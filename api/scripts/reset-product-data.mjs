import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

import knexFactory from 'knex';
import { config as loadEnv } from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const apiRoot = path.resolve(__dirname, '..');

loadEnv({ path: path.join(apiRoot, '.env') });

const require = createRequire(import.meta.url);
const knexfile = require(path.join(apiRoot, 'knexfile.js'));
const db = knexFactory(knexfile.development);

const ROOT_TABLES = [
  'product_category',
  'brand',
  'product_group',
  'product_variant',
  'technical_document'
];

const DELETE_ORDER = [
  'product_spec',
  'variant_spec',
  'variant_attribute',
  'product_image',
  'product_group_tag',
  'project_product_group',
  'service_product_group',
  'technical_document',
  'variant_spec_group',
  'product_variant',
  'spec_group',
  'product_group',
  'brand',
  'product_category'
];

const NULLIFY_ACTIONS = [
  { table: 'pending_product_group', column: 'mapped_official_id' },
  { table: 'pending_variant', column: 'mapped_official_id' },
  { table: 'quote_item', column: 'product_variant_id' }
];

const BLOCKING_CORE_REFERENCES = [
  { table: 'quote_item', column: 'product_group_id', preserve: 'quotes' }
];

const FILE_USAGE_ENTITY_TYPES = [
  'product_category',
  'brand',
  'product_group',
  'product_variant',
  'technical_document',
  'product_image'
];

const PRESERVED_MODULES = [
  'users',
  'roles',
  'permissions',
  'website settings / company_info',
  'menus',
  'page contents',
  'redirects',
  'services',
  'projects',
  'contacts',
  'quotes'
];

async function main() {
  const confirm = process.argv.includes('--confirm');

  try {
    const plan = await buildResetPlan(db);
    printDryRun(plan);

    if (!confirm) {
      console.log('\nDry run only. Nothing was deleted.');
      console.log('Re-run with: node scripts/reset-product-data.mjs --confirm');
      return;
    }

    if (plan.blockers.length > 0) {
      console.error('\nCleanup aborted. Preserved-module references still block product deletion.');
      printRows(
        'Blocking references',
        plan.blockers.map((item) => ({
          target: `${item.table}.${item.column}`,
          rows: item.rows,
          preserve: item.preserve
        }))
      );
      process.exitCode = 1;
      return;
    }

    const result = await executeCleanup(db, plan);
    const postPlan = await buildResetPlan(db);

    console.log('\nConfirm cleanup completed.');
    printRows('DB operations', result.operations);
    printRows(
      'Post-cleanup counts',
      [
        ...postPlan.rootCounts.map((item) => ({
          item: `${item.table} rows`,
          count: item.count
        })),
        ...postPlan.childCounts.map((item) => ({
          item: `${item.table} rows`,
          count: item.count
        })),
        {
          item: 'product-domain file_usage rows',
          count: postPlan.fileUsageRows
        }
      ]
    );
  } catch (error) {
    console.error('\nReset failed.');
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  } finally {
    await db.destroy();
  }
}

async function buildResetPlan(knex) {
  const rootCounts = await countTables(knex, ROOT_TABLES);
  const childCounts = await countTables(
    knex,
    DELETE_ORDER.filter((table) => !ROOT_TABLES.includes(table))
  );

  const nullify = [];
  for (const item of NULLIFY_ACTIONS) {
    if (!(await hasTable(knex, item.table))) continue;
    const rows = await countWhereNotNull(knex, item.table, item.column);
    if (rows > 0) {
      nullify.push({ ...item, rows });
    }
  }

  const blockers = [];
  for (const item of BLOCKING_CORE_REFERENCES) {
    if (!(await hasTable(knex, item.table))) continue;
    const rows = await countWhereNotNull(knex, item.table, item.column);
    if (rows > 0) {
      blockers.push({ ...item, rows });
    }
  }

  const fileUsageRows = await countFileUsageRows(knex);
  const detailRoutes = await collectDetailCounts(knex);

  return {
    rootCounts,
    childCounts,
    nullify,
    blockers,
    fileUsageRows,
    detailRoutes
  };
}

async function executeCleanup(knex, plan) {
  const operations = [];

  await knex.transaction(async (trx) => {
    for (const item of plan.nullify) {
      const rows = await trx(item.table).whereNotNull(item.column).update({
        [item.column]: null
      });
      operations.push({
        operation: 'NULLIFY',
        target: `${item.table}.${item.column}`,
        rows: toNumber(rows)
      });
    }

    const fileUsageRows = await trx('file_usage')
      .whereIn('entity_type', FILE_USAGE_ENTITY_TYPES)
      .delete();
    operations.push({
      operation: 'DELETE',
      target: 'file_usage (product domain entity_type)',
      rows: toNumber(fileUsageRows)
    });

    for (const table of DELETE_ORDER) {
      if (!(await hasTable(trx, table))) continue;
      const rows = await trx(table).delete();
      operations.push({
        operation: 'DELETE',
        target: table,
        rows: toNumber(rows)
      });
    }
  });

  return { operations };
}

async function countTables(knex, tables) {
  const rows = [];
  for (const table of tables) {
    if (!(await hasTable(knex, table))) continue;
    const row = await knex(table).count({ count: '*' }).first();
    rows.push({ table, count: toNumber(row?.count) });
  }
  return rows;
}

async function countWhereNotNull(knex, table, column) {
  const row = await knex(table).whereNotNull(column).count({ count: '*' }).first();
  return toNumber(row?.count);
}

async function countFileUsageRows(knex) {
  if (!(await hasTable(knex, 'file_usage'))) return 0;
  const row = await knex('file_usage')
    .whereIn('entity_type', FILE_USAGE_ENTITY_TYPES)
    .count({ count: '*' })
    .first();
  return toNumber(row?.count);
}

async function hasTable(knex, table) {
  return knex.schema.hasTable(table);
}

async function collectDetailCounts(knex) {
  const counts = {};
  for (const table of [...ROOT_TABLES, ...DELETE_ORDER, 'file_usage', ...NULLIFY_ACTIONS.map((i) => i.table), ...BLOCKING_CORE_REFERENCES.map((i) => i.table)]) {
    counts[table] = counts[table] ?? (await hasTable(knex, table));
  }
  return counts;
}

function printDryRun(plan) {
  printRows(
    'Dry run summary',
    [
      ...plan.rootCounts.map((item) => ({
        item: `${item.table} rows`,
        action: item.count
      })),
      ...plan.childCounts.map((item) => ({
        item: `${item.table} rows`,
        action: item.count
      })),
      {
        item: 'product-domain file_usage rows',
        action: plan.fileUsageRows
      },
      {
        item: 'nullable references to clear',
        action: plan.nullify.reduce((sum, item) => sum + item.rows, 0)
      },
      {
        item: 'blocking preserved references',
        action: plan.blockers.reduce((sum, item) => sum + item.rows, 0)
      }
    ]
  );

  printRows(
    'Nullable references to clear',
    plan.nullify.map((item) => ({
      target: `${item.table}.${item.column}`,
      rows: item.rows,
      action: 'SET NULL'
    }))
  );

  printRows(
    'Blocking preserved references',
    plan.blockers.map((item) => ({
      target: `${item.table}.${item.column}`,
      rows: item.rows,
      preserve: item.preserve
    }))
  );

  printRows(
    'Delete order',
    DELETE_ORDER.map((table, index) => ({
      step: index + 1,
      table
    }))
  );

  printRows(
    'Preserved modules',
    PRESERVED_MODULES.map((item) => ({ module: item }))
  );
}

function printRows(title, rows) {
  console.log(`\n${title}`);
  if (!rows.length) {
    console.log('(none)');
    return;
  }
  console.table(rows);
}

function toNumber(value) {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

await main();
