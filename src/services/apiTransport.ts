const PRODUCTION_API_BASE = 'https://plastquest.frknyldz38.workers.dev';

function isNativeWebView(): boolean {
  const { protocol, hostname, port } = window.location;
  return protocol === 'capacitor:' ||
    (hostname === 'localhost' && port === '' && (protocol === 'https:' || protocol === 'http:'));
}

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  (isNativeWebView() ? PRODUCTION_API_BASE : window.location.origin)
).replace(/\/$/, '');

function rewriteApiRequest(input: RequestInfo | URL): RequestInfo | URL {
  const rewrite = (value: string) => value.startsWith('/api/') ? API_BASE_URL + value : value;
  if (typeof input === 'string') return rewrite(input);
  if (input instanceof URL) {
    const next = rewrite(input.toString());
    return next === input.toString() ? input : new URL(next);
  }
  if (input instanceof Request) {
    const next = rewrite(input.url);
    return next === input.url ? input : new Request(next, input);
  }
  return input;
}

let installed = false;
/** Route existing relative API calls to the canonical Worker from bundled Capacitor builds. */
export function installApiTransport(): void {
  if (installed) return;
  installed = true;
  const nativeFetch = window.fetch.bind(window);
  window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
    const originalUrl = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    const isApiRequest = originalUrl.startsWith("/api/") || originalUrl.startsWith(API_BASE_URL + "/api/");
    const requestInit = isApiRequest ? { ...init, credentials: init?.credentials ?? "include" } : init;
    return nativeFetch(rewriteApiRequest(input), requestInit);
  };
}
