import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..', '..');

const API_BASE_URL = (process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000').replace(/\/$/, '');
const ADMIN_BASE_URL = (process.env.ADMIN_BASE_URL || 'http://localhost:3001').replace(/\/$/, '');
const FRONTEND_BASE_URL = (process.env.FRONTEND_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const ADMIN_EMAIL = process.env.ADMIN_QA_EMAIL || 'admin@songthanh.local';
const ADMIN_PASSWORD = process.env.ADMIN_QA_PASSWORD || 'ChangeMe123!';
const STORAGE_KEY = 'song-thanh-admin-auth';
const CDP_PORT = Number(process.env.END_USER_QA_CDP_PORT || 9224);

const runId = new Date().toISOString().replace(/[-:.TZ]/g, '').slice(0, 14);
const results = [];
const context = {};
const CASE_DATA_IMPACT = {
  'PUB-API-04': 'Creates one QA contact_request.',
  'PUB-API-05': 'Creates one QA quote_request and one QA quote_item.',
  'ADM-API-02': 'Creates, public-verifies, then archives one QA product_highlight_spec.'
};

async function main() {
  await apiCase('ENV-01', 'API, admin, frontend are reachable', async () => {
    const [api, admin, frontend] = await Promise.all([
      requestRaw(`${API_BASE_URL}/health`),
      requestRaw(`${ADMIN_BASE_URL}/login`),
      requestRaw(FRONTEND_BASE_URL)
    ]);

    assert(api.status === 200, `API health returned ${api.status}`);
    assert(admin.status < 500, `Admin login returned ${admin.status}`);
    assert(frontend.status < 500, `Frontend home returned ${frontend.status}`);

    return {
      api: api.status,
      admin: admin.status,
      frontend: frontend.status
    };
  });

  await apiCase('PUB-API-01', 'Public site shell exposes company identity', async () => {
    const response = await requestJson('/public/site-shell');
    assert(response.ok, `site-shell returned ${response.status}`);
    const data = unwrap(response);
    assert(data?.company_info?.display_name, 'company_info.display_name is missing');
    assert(data?.company_info?.hotline || data?.company_info?.email, 'contact identity is missing');
    return pick(data.company_info, ['display_name', 'hotline', 'email']);
  });

  await apiCase('PUB-API-02', 'Public product list and detail expose variants and quick specs', async () => {
    const list = await requestJson('/public/product-groups?page=1&page_size=5');
    assert(list.ok, `product list returned ${list.status}`);
    const product = extractItems(unwrap(list))[0];
    assert(product?.id && product?.slug, 'no public product group returned');

    const detail = await requestJson(`/public/product-groups/${encodeURIComponent(product.slug)}`);
    assert(detail.ok, `product detail returned ${detail.status}`);
    const productDetail = unwrap(detail);
    const variants = Array.isArray(productDetail?.variants) ? productDetail.variants : [];
    assert(variants.length > 0, 'product detail has no variants');
    const firstVariant = variants.find((variant) => Array.isArray(variant.highlight_specs) && variant.highlight_specs.length > 0) || variants[0];
    assert(firstVariant?.id, 'first variant id is missing');
    assert(Array.isArray(firstVariant.highlight_specs), 'variant highlight_specs is missing');

    context.product = product;
    context.productDetail = productDetail;
    context.variant = firstVariant;

    return {
      product: product.slug,
      variant_count: variants.length,
      first_variant_highlights: firstVariant.highlight_specs.length
    };
  });

  await apiCase('PUB-API-03', 'Public search suggestions return product candidates', async () => {
    const query = firstSearchToken(context.product?.name || 'led');
    const response = await requestJson(`/public/search-suggestions?q=${encodeURIComponent(query)}`);
    assert(response.ok, `search suggestions returned ${response.status}`);
    const items = extractItems(unwrap(response));
    assert(items.length > 0, `no suggestions for ${query}`);
    return { query, count: items.length };
  });

  await apiCase('PUB-API-04', 'Public contact form validates and accepts a real submission', async () => {
    const invalid = await requestJson('/public/contact-requests', {
      method: 'POST',
      body: {}
    });
    assert(!invalid.ok && invalid.status >= 400, `invalid contact payload returned ${invalid.status}`);

    const valid = await requestJson('/public/contact-requests', {
      method: 'POST',
      body: {
        full_name: `QA End User ${runId}`,
        phone: '0900000000',
        email: `qa-contact-${runId}@example.com`,
        company_name: 'QA Song Thanh',
        message: `End-user smoke test contact ${runId}`,
        source_page: '/qa/end-user-smoke'
      }
    });
    assert(valid.status === 201, `valid contact returned ${valid.status}`);
    const data = unwrap(valid);
    assert(data?.contact_request?.id, 'created contact_request.id is missing');
    return {
      rejected_status: invalid.status,
      created_contact_id: data.contact_request.id,
      created_status: data.contact_request.status
    };
  });

  await apiCase('PUB-API-05', 'Public quote request accepts selected product and variant', async () => {
    const product = context.product;
    const variant = context.variant;
    assert(product?.id, 'product id is missing from previous case');

    const valid = await requestJson('/public/quote-requests', {
      method: 'POST',
      body: {
        full_name: `QA Quote ${runId}`,
        phone: '0901234567',
        email: `qa-quote-${runId}@example.com`,
        company_name: 'QA Song Thanh',
        address: 'QA address',
        message: `End-user smoke test quote ${runId}`,
        items: [
          {
            product_group_id: product.id,
            product_variant_id: variant?.id,
            quantity: 1,
            notes: 'Created by end-user smoke test'
          }
        ]
      }
    });
    assert(valid.status === 201, `valid quote returned ${valid.status}`);
    const data = unwrap(valid);
    assert(data?.quote_request?.id, 'created quote_request.id is missing');
    assert(Array.isArray(data.items) && data.items.length === 1, 'quote item was not created');
    return {
      created_quote_id: data.quote_request.id,
      item_count: data.items.length
    };
  });

  await apiCase('ADM-API-01', 'Admin auth rejects bad credentials and accepts seeded admin', async () => {
    const invalid = await requestJson('/auth/login', {
      method: 'POST',
      body: {
        email: ADMIN_EMAIL,
        password: `wrong-${runId}`
      }
    });
    assert(!invalid.ok && invalid.status >= 400, `bad login returned ${invalid.status}`);

    const login = await requestJson('/auth/login', {
      method: 'POST',
      body: {
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD
      }
    });
    assert(login.ok, `seeded login returned ${login.status}`);
    const session = unwrap(login);
    assert(session?.access_token, 'access_token is missing');

    const me = await requestJson('/auth/me', {
      headers: {
        Authorization: `Bearer ${session.access_token}`
      }
    });
    assert(me.ok, `auth/me returned ${me.status}`);
    context.session = session;
    return {
      rejected_status: invalid.status,
      user_email: session.user?.email || ADMIN_EMAIL,
      permission_count: Array.isArray(session.permissions) ? session.permissions.length : null
    };
  });

  await apiCase('ADM-API-02', 'Admin can manage a manual highlight spec and public detail reflects it', async () => {
    const session = context.session;
    const product = context.product;
    const variant = context.variant;
    assert(session?.access_token, 'admin session is missing');
    assert(product?.id && product?.slug && variant?.id, 'product or variant context is missing');

    const headers = { Authorization: `Bearer ${session.access_token}` };
    const listBefore = await requestJson(
      `/song-thanh/product-groups/${product.id}/highlight-specs?variant_id=${variant.id}`,
      { headers }
    );
    assert(listBefore.ok, `highlight list returned ${listBefore.status}`);

    const suggestions = await requestJson(
      `/song-thanh/product-groups/${product.id}/highlight-spec-suggestions?variant_id=${variant.id}`,
      { headers }
    );
    assert(suggestions.ok, `highlight suggestions returned ${suggestions.status}`);

    const createLabel = `QA highlight ${runId}`;
    const create = await requestJson(`/song-thanh/product-groups/${product.id}/highlight-specs`, {
      method: 'POST',
      headers,
      body: {
        product_variant_id: variant.id,
        source_type: 'manual',
        display_label: createLabel,
        display_value: 'before update',
        sort_order: 999
      }
    });
    assert(create.ok, `highlight create returned ${create.status}`);
    const created = unwrap(create)?.highlight_spec;
    assert(created?.id, 'created highlight id is missing');

    let archived = false;
    try {
      const updatedLabel = `QA highlight updated ${runId}`;
      const update = await requestJson(`/song-thanh/product-groups/${product.id}/highlight-specs/${created.id}`, {
        method: 'PUT',
        headers,
        body: {
          display_label: updatedLabel,
          display_value: 'after update',
          sort_order: 998
        }
      });
      assert(update.ok, `highlight update returned ${update.status}`);

      const reorder = await requestJson(`/song-thanh/product-groups/${product.id}/highlight-specs/reorder`, {
        method: 'POST',
        headers,
        body: {
          items: [{ id: created.id, sort_order: 997 }]
        }
      });
      assert(reorder.ok, `highlight reorder returned ${reorder.status}`);

      const publicDetail = await requestJson(`/public/product-groups/${encodeURIComponent(product.slug)}`);
      assert(publicDetail.ok, `public detail after highlight update returned ${publicDetail.status}`);
      const variants = unwrap(publicDetail)?.variants || [];
      const publicVariant = variants.find((item) => item.id === variant.id);
      const publicLabels = (publicVariant?.highlight_specs || []).map((item) => item.display_label || item.label);
      assert(publicLabels.includes(updatedLabel), 'updated highlight is not visible in public variant detail');

      const archive = await requestJson(`/song-thanh/product-groups/${product.id}/highlight-specs/${created.id}/archive`, {
        method: 'POST',
        headers
      });
      assert(archive.ok, `highlight archive returned ${archive.status}`);
      archived = true;

      const listAfter = await requestJson(
        `/song-thanh/product-groups/${product.id}/highlight-specs?variant_id=${variant.id}`,
        { headers }
      );
      assert(listAfter.ok, `highlight list after archive returned ${listAfter.status}`);
      const stillActive = extractItems(unwrap(listAfter)).some((item) => item.id === created.id);
      assert(!stillActive, 'archived highlight is still active');

      return {
        variant_id: variant.id,
        suggestions: extractItems(unwrap(suggestions)).length,
        before_count: extractItems(unwrap(listBefore)).length,
        created_highlight_id: created.id,
        public_verified: true,
        archived: true
      };
    } finally {
      if (!archived) {
        await requestJson(`/song-thanh/product-groups/${product.id}/highlight-specs/${created.id}/archive`, {
          method: 'POST',
          headers
        }).catch(() => undefined);
      }
    }
  });

  let browser;
  try {
    browser = await openBrowser();
    const page = await createPage(browser.cdpUrl);
    await page.enable();

    await browserCase('UI-PUB-01', 'Public home renders without runtime overlay on desktop', async () => {
      await page.setViewport(1440, 1000, false);
      await page.navigate(`${FRONTEND_BASE_URL}/`);
      const state = await inspectBrowserPage(page, ['song thanh']);
      assert(state.no_runtime_overlay, 'Next/runtime overlay is visible');
      assert(state.has_expected_text, 'home did not contain expected text');
      assert(state.no_horizontal_overflow, `horizontal overflow ${state.overflow_px}px`);
      return state;
    });

    await browserCase('UI-PUB-02', 'Public product listing works with a search query', async () => {
      const query = firstSearchToken(context.product?.name || 'led');
      await page.setViewport(1440, 1000, false);
      await page.navigate(`${FRONTEND_BASE_URL}/san-pham/danh-sach?q=${encodeURIComponent(query)}`);
      const state = await inspectBrowserPage(page, ['san pham']);
      assert(state.no_runtime_overlay, 'Next/runtime overlay is visible');
      assert(state.has_expected_text, 'listing did not contain product wording');
      assert(state.no_horizontal_overflow, `horizontal overflow ${state.overflow_px}px`);
      return { ...state, query };
    });

    await browserCase('UI-PUB-03', 'Public product detail shows quick specs and request actions', async () => {
      const slug = context.product?.slug;
      assert(slug, 'product slug is missing');
      await page.setViewport(1440, 1000, false);
      await page.navigate(`${FRONTEND_BASE_URL}/san-pham/${encodeURIComponent(slug)}`);
      const state = await inspectBrowserPage(page, ['thong so noi bat', 'yeu cau bao gia']);
      assert(state.no_runtime_overlay, 'Next/runtime overlay is visible');
      assert(state.has_expected_text, 'detail did not show quick specs and request action');
      assert(state.no_horizontal_overflow, `horizontal overflow ${state.overflow_px}px`);
      return state;
    });

    await browserCase('UI-PUB-04', 'Public product detail is usable on mobile width', async () => {
      const slug = context.product?.slug;
      assert(slug, 'product slug is missing');
      await page.setViewport(390, 844, true);
      await page.navigate(`${FRONTEND_BASE_URL}/san-pham/${encodeURIComponent(slug)}`);
      const state = await inspectBrowserPage(page, ['thong so noi bat']);
      assert(state.no_runtime_overlay, 'Next/runtime overlay is visible');
      assert(state.has_expected_text, 'mobile detail did not show quick specs');
      assert(state.no_horizontal_overflow, `horizontal overflow ${state.overflow_px}px`);
      return state;
    });

    await browserCase('UI-PUB-05', 'Public contact page exposes the expected form fields', async () => {
      await page.setViewport(1440, 1000, false);
      await page.navigate(`${FRONTEND_BASE_URL}/lien-he`);
      const state = await page.evaluate(`(() => {
        const names = ['full_name', 'phone', 'email', 'company_name', 'message'];
        const fields = Object.fromEntries(names.map((name) => [name, Boolean(document.querySelector('[name="' + name + '"]'))]));
        const text = normalizeForQa(document.body.innerText || '');
        return {
          fields,
          has_submit: /gui|lien he|yeu cau/.test(text),
          no_runtime_overlay: noRuntimeOverlay(),
          no_horizontal_overflow: noHorizontalOverflow(),
          overflow_px: overflowPixels()
        };
      })()`);
      assert(state.no_runtime_overlay, 'Next/runtime overlay is visible');
      assert(Object.values(state.fields).every(Boolean), `missing fields ${JSON.stringify(state.fields)}`);
      assert(state.no_horizontal_overflow, `horizontal overflow ${state.overflow_px}px`);
      return state;
    });

    await browserCase('UI-ADM-01', 'Admin dashboard loads after seeded login', async () => {
      await seedAdminAuth(page, context.session);
      await page.setViewport(1440, 1000, false);
      await page.navigate(`${ADMIN_BASE_URL}/dashboard`);
      const state = await inspectAdminPage(page, ['tong quan']);
      assert(state.no_runtime_overlay, 'Next/runtime overlay is visible');
      assert(state.has_shell, 'admin shell is missing');
      assert(state.has_expected_text, 'dashboard wording is missing');
      return state;
    });

    await browserCase('UI-ADM-02', 'Admin product group detail exposes variant highlight workspace', async () => {
      const product = context.product;
      assert(product?.id, 'product id is missing');
      await page.setViewport(1440, 1100, false);
      await page.navigate(`${ADMIN_BASE_URL}/product-groups/${product.id}`);
      await page.wait(1200);
      const opened = await page.evaluate(`(() => {
        const root = document.querySelector('[data-product-group-workspace="true"]') || document.querySelector('main');
        const buttons = Array.from(root?.querySelectorAll('button') || []);
        const button = buttons.find((item) => {
          const label = normalizeForQa(item.textContent || '').replace(/[^a-z0-9 ]+/g, ' ');
          return label.includes('xem') && label.includes('sua') && label.includes('noi bat');
        }) || buttons.find((item) => {
          const label = normalizeForQa(item.textContent || '');
          return label.includes('noi bat') && label.includes('thong so');
        });
        if (!button) return false;
        button.click();
        return true;
      })()`);
      assert(opened, 'could not open the first variant workspace');
      await page.wait(900);
      const state = await inspectAdminPage(page, ['thong so noi bat', 'preview ngoai web', 'them thu cong']);
      assert(state.no_runtime_overlay, 'Next/runtime overlay is visible');
      assert(state.has_shell, 'admin shell is missing');
      assert(state.has_expected_text, 'highlight workspace wording is missing');
      return state;
    });

    await page.close().catch(() => undefined);
  } finally {
    if (browser) await browser.close();
  }

  writeReport();
  printSummary();

  if (results.some((result) => result.status === 'FAIL')) {
    process.exitCode = 1;
  }
}

async function apiCase(id, title, fn) {
  return runCase(id, 'api', title, fn);
}

async function browserCase(id, title, fn) {
  return runCase(id, 'browser', title, fn);
}

async function runCase(id, area, title, fn) {
  const started = Date.now();
  try {
    const evidence = await fn();
    results.push({
      id,
      area,
      title,
      status: 'PASS',
      duration_ms: Date.now() - started,
      evidence
    });
  } catch (error) {
    results.push({
      id,
      area,
      title,
      status: 'FAIL',
      duration_ms: Date.now() - started,
      error: error?.message || String(error)
    });
  }
}

async function requestRaw(url, options = {}) {
  const response = await fetch(url, {
    method: options.method || 'GET',
    headers: options.headers || {},
    body: options.body
  });
  const text = await response.text();
  return {
    ok: response.ok,
    status: response.status,
    text
  };
}

async function requestJson(pathname, options = {}) {
  const url = pathname.startsWith('http') ? pathname : `${API_BASE_URL}${pathname}`;
  const headers = {
    Accept: 'application/json',
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {})
  };
  const response = await fetch(url, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const text = await response.text();
  let payload = null;
  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    payload = text;
  }
  return {
    ok: response.ok,
    status: response.status,
    payload,
    text
  };
}

function unwrap(response) {
  return response?.payload?.data ?? response?.payload;
}

function extractItems(value) {
  if (Array.isArray(value)) return value;
  if (Array.isArray(value?.items)) return value.items;
  if (Array.isArray(value?.data?.items)) return value.data.items;
  if (Array.isArray(value?.suggestions)) return value.suggestions;
  if (Array.isArray(value?.data?.suggestions)) return value.data.suggestions;
  return [];
}

function firstSearchToken(value) {
  const token = String(value || 'led')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/\s+/)
    .find((part) => part.length >= 3);
  return token || 'led';
}

function pick(record, keys) {
  return Object.fromEntries(keys.map((key) => [key, record?.[key] ?? null]));
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function seedAdminAuth(page, session) {
  assert(session?.access_token, 'admin session missing');
  await page.navigate(`${ADMIN_BASE_URL}/login`);
  await page.evaluate(`
    window.localStorage.setItem(${JSON.stringify(STORAGE_KEY)}, ${JSON.stringify(
      JSON.stringify({
        accessToken: session.access_token,
        refreshToken: session.refresh_token,
        user: session.user,
        permissions: session.permissions,
        roles: []
      })
    )});
  `);
}

async function inspectBrowserPage(page, expectedText) {
  return page.evaluate(`(() => inspectQaPage(${JSON.stringify(expectedText)}, false))()`);
}

async function inspectAdminPage(page, expectedText) {
  return page.evaluate(`(() => inspectQaPage(${JSON.stringify(expectedText)}, true))()`);
}

async function openBrowser() {
  if (process.env.END_USER_QA_CDP_URL) {
    return {
      cdpUrl: process.env.END_USER_QA_CDP_URL.replace(/\/$/, ''),
      close: async () => undefined
    };
  }

  const executable = findBrowserExecutable();
  if (!executable) {
    throw new Error('No Chrome or Edge executable found for browser QA.');
  }

  const userDataDir = mkdtempSync(path.join(tmpdir(), 'song-thanh-end-user-qa-'));
  const child = spawn(
    executable,
    [
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${userDataDir}`,
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      'about:blank'
    ],
    {
      stdio: 'ignore',
      detached: false
    }
  );

  const cdpUrl = `http://127.0.0.1:${CDP_PORT}`;
  await waitForCdp(cdpUrl);

  return {
    cdpUrl,
    close: async () => {
      child.kill();
      await delay(300);
      rmSync(userDataDir, { recursive: true, force: true });
    }
  };
}

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  ].filter(Boolean);
  return candidates.find((candidate) => existsSync(candidate));
}

async function waitForCdp(cdpUrl) {
  const started = Date.now();
  while (Date.now() - started < 10000) {
    try {
      const response = await fetch(`${cdpUrl}/json/version`);
      if (response.ok) return;
    } catch {
      // Browser is still starting.
    }
    await delay(250);
  }
  throw new Error(`CDP browser did not start at ${cdpUrl}`);
}

async function createPage(cdpUrl) {
  let response = await fetch(`${cdpUrl}/json/new?${encodeURIComponent('about:blank')}`);
  if (response.status === 405) {
    response = await fetch(`${cdpUrl}/json/new?${encodeURIComponent('about:blank')}`, { method: 'PUT' });
  }
  const target = await response.json();
  return new CdpPage(target.webSocketDebuggerUrl);
}

class CdpPage {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.runtimeErrors = [];
  }

  async enable() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (event) => this.onMessage(event));
    await this.send('Page.enable');
    await this.send('Runtime.enable');
    await this.send('Log.enable');
    await this.installQaHelpers();
  }

  async installQaHelpers() {
    await this.send('Page.addScriptToEvaluateOnNewDocument', {
      source: `
        window.normalizeForQa = function normalizeForQa(value) {
          return String(value || '')
            .normalize('NFD')
            .replace(/[\\u0300-\\u036f]/g, '')
            .replace(/[\\u0111\\u0110]/g, function(char) { return char === '\\u0111' ? 'd' : 'D'; })
            .toLowerCase()
            .replace(/\\s+/g, ' ')
            .trim();
        };
        window.noRuntimeOverlay = function noRuntimeOverlay() {
          return !Array.from(document.querySelectorAll('nextjs-portal, [data-nextjs-dialog-overlay], [data-nextjs-dialog]')).some(function(node) {
            return /Unhandled Runtime Error|Hydration failed|Application error|Failed to compile|Runtime Error|Unexpected server error/i.test(node.textContent || '');
          });
        };
        window.overflowPixels = function overflowPixels() {
          return Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth);
        };
        window.noHorizontalOverflow = function noHorizontalOverflow() {
          return window.overflowPixels() <= 2;
        };
        window.inspectQaPage = function inspectQaPage(expectedText, admin) {
          var bodyText = document.body ? document.body.innerText || '' : '';
          var normalized = window.normalizeForQa(bodyText);
          var expected = expectedText || [];
          return {
            url: window.location.href,
            title: document.title,
            no_runtime_overlay: window.noRuntimeOverlay(),
            no_horizontal_overflow: window.noHorizontalOverflow(),
            overflow_px: window.overflowPixels(),
            has_expected_text: expected.every(function(item) { return normalized.includes(window.normalizeForQa(item)); }),
            has_shell: admin ? Boolean(document.querySelector('[data-admin-sidebar]') && document.querySelector('[data-admin-topbar]')) : true,
            text_sample: normalized.slice(0, 240)
          };
        };
      `
    });
  }

  onMessage(event) {
    const message = JSON.parse(event.data);
    if (message.id && this.pending.has(message.id)) {
      const { resolve, reject } = this.pending.get(message.id);
      this.pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
      return;
    }
    if (message.method === 'Runtime.exceptionThrown') {
      this.runtimeErrors.push(message.params?.exceptionDetails?.text || 'Runtime exception');
    }
    if (message.method === 'Log.entryAdded' && message.params?.entry?.level === 'error') {
      this.runtimeErrors.push(message.params.entry.text || 'Log error');
    }
  }

  send(method, params = {}) {
    const id = this.nextId++;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`CDP timeout: ${method}`));
        }
      }, 12000);
    });
  }

  async setViewport(width, height, mobile) {
    await this.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile
    }).catch(() => undefined);
  }

  async navigate(url) {
    await this.send('Page.navigate', { url });
    await this.waitForLoadState();
    await this.wait(900);
  }

  async waitForLoadState() {
    const started = Date.now();
    while (Date.now() - started < 12000) {
      try {
        const ready = await this.evaluate('document.readyState');
        if (ready === 'interactive' || ready === 'complete') return;
      } catch {
        // Navigation may still be committing.
      }
      await this.wait(150);
    }
  }

  async evaluate(expression) {
    const result = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true
    });
    if (result.exceptionDetails) {
      throw new Error(result.exceptionDetails.text || 'Evaluation failed');
    }
    return result.result?.value;
  }

  wait(ms) {
    return delay(ms);
  }

  async close() {
    if (this.ws) this.ws.close();
  }
}

function writeReport() {
  const reportDir = path.join(ROOT, 'docs', 'working-notes');
  mkdirSync(reportDir, { recursive: true });
  const reportPath = path.join(reportDir, 'end-user-qa-last-run.md');
  const lines = [
    '# End-user QA last run',
    '',
    `Run id: \`${runId}\``,
    `Date: \`${new Date().toISOString()}\``,
    '',
    '| Case | Area | Result | Duration | QA data | Notes |',
    '| --- | --- | --- | ---: | --- | --- |'
  ];

  for (const result of results) {
    const note = result.status === 'PASS'
      ? compactEvidence(result.evidence)
      : result.error;
    lines.push(
      `| ${result.id} | ${result.area} | ${result.status} | ${result.duration_ms}ms | ${escapeTable(
        CASE_DATA_IMPACT[result.id] || 'No persistent QA data.'
      )} | ${escapeTable(note)} |`
    );
  }

  lines.push('', 'Generated by `node scripts/qa/end-user-smoke.mjs`.');
  writeFileSync(reportPath, `${lines.join('\n')}\n`, 'utf8');
}

function compactEvidence(value) {
  if (!value) return '';
  const text = JSON.stringify(value);
  return text.length > 280 ? `${text.slice(0, 277)}...` : text;
}

function escapeTable(value) {
  return String(value || '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

function printSummary() {
  const failed = results.filter((result) => result.status === 'FAIL');
  console.log(`End-user QA run ${runId}`);
  console.log(`Targets: API=${API_BASE_URL} Admin=${ADMIN_BASE_URL} Frontend=${FRONTEND_BASE_URL}`);
  for (const result of results) {
    const suffix = result.status === 'PASS' ? '' : ` - ${result.error}`;
    console.log(`${result.status} ${result.id} ${result.title}${suffix}`);
  }
  console.log(`Report: ${path.join(ROOT, 'docs', 'working-notes', 'end-user-qa-last-run.md')}`);
  console.log(`Summary: ${results.length - failed.length}/${results.length} passed`);
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

main().catch((error) => {
  console.error(error?.stack || error?.message || String(error));
  process.exit(1);
});
