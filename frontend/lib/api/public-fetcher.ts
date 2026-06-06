type ApiSuccessEnvelope<T> = {
  ok: true;
  data: T;
  meta: Record<string, unknown>;
};

type ApiErrorEnvelope = {
  ok: false;
  error: {
    code: string;
    message: string;
    details: unknown;
  };
};

type PublicApiEnvelope<T> = ApiSuccessEnvelope<T> | ApiErrorEnvelope;

const DEFAULT_REVALIDATE_SECONDS = 60;

export class PublicApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code: string,
    public readonly details: unknown
  ) {
    super(message);
    this.name = 'PublicApiError';
  }
}

function resolvePublicApiUrl(pathname: string): string {
  if (typeof window !== 'undefined') {
    return pathname;
  }

  const baseUrl =
    process.env.API_BASE_URL ??
    process.env.NEXT_PUBLIC_API_BASE_URL ??
    'http://localhost:4000';

  return `${baseUrl}${pathname}`;
}

function isMutatingMethod(method: string | undefined): boolean {
  if (!method) return false;
  const normalized = method.toUpperCase();
  return normalized === 'POST' || normalized === 'PUT' || normalized === 'PATCH' || normalized === 'DELETE';
}

export async function publicFetcher<T>(pathname: string, init?: RequestInit): Promise<T> {
  const mutating = isMutatingMethod(init?.method);

  const fetchInit: RequestInit & { next?: { revalidate?: number | false; tags?: string[] } } = {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init?.headers ?? {})
    }
  };

  const hasCacheOverride = init && ('cache' in init || 'next' in (init as Record<string, unknown>));

  if (!hasCacheOverride) {
    if (mutating) {
      fetchInit.cache = 'no-store';
    } else {
      fetchInit.next = { revalidate: DEFAULT_REVALIDATE_SECONDS };
    }
  }

  const response = await fetch(resolvePublicApiUrl(pathname), fetchInit);

  let payload: PublicApiEnvelope<T> | null = null;
  try {
    payload = (await response.json()) as PublicApiEnvelope<T>;
  } catch {
    payload = null;
  }

  if (!response.ok || !payload || !payload.ok) {
    const code = payload && !payload.ok ? payload.error.code : 'HTTP_ERROR';
    const message =
      payload && !payload.ok ? payload.error.message : `HTTP ${response.status} ${response.statusText}`.trim();
    const details = payload && !payload.ok ? payload.error.details : null;

    throw new PublicApiError(message, response.status, code, details);
  }

  return payload.data;
}
