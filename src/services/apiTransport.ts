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
  const rewrite = (value: string) => {
    if (value.startsWith('/api/')) return API_BASE_URL + value;
    try {
      const parsed = new URL(value);
      if (parsed.origin === window.location.origin && parsed.pathname.startsWith('/api/')) {
        return API_BASE_URL + parsed.pathname + parsed.search + parsed.hash;
      }
    } catch {
      // Leave non-URL RequestInfo values unchanged.
    }
    return value;
  };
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
    const rewrittenInput = rewriteApiRequest(input);
    const rewrittenUrl = typeof rewrittenInput === "string"
      ? rewrittenInput
      : rewrittenInput instanceof URL
        ? rewrittenInput.toString()
        : rewrittenInput.url;
    const isApiRequest = rewrittenUrl.startsWith(API_BASE_URL + "/api/");
    const requestInit = isApiRequest ? { ...init, credentials: init?.credentials ?? "include" } : init;
    return nativeFetch(rewrittenInput, requestInit);
  };
}
