import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const API_BASE_URL = "https://plastquest.frknyldz38.workers.dev";

function installNativeWindow() {
  const nativeFetch = vi.fn(async () => new Response("ok"));
  const fakeWindow = {
    location: {
      protocol: "https:",
      hostname: "localhost",
      port: "",
      origin: "https://localhost",
    },
    fetch: nativeFetch,
  };
  vi.stubGlobal("window", fakeWindow);
  return { nativeFetch, fakeWindow };
}

beforeEach(() => vi.resetModules());
afterEach(() => vi.unstubAllGlobals());

describe("Capacitor API transport", () => {
  it("rewrites relative API paths and includes session credentials", async () => {
    const { nativeFetch, fakeWindow } = installNativeWindow();
    const { installApiTransport } = await import("../src/services/apiTransport");

    installApiTransport();
    await fakeWindow.fetch("/api/entitlements");

    expect(nativeFetch).toHaveBeenCalledWith(
      API_BASE_URL + "/api/entitlements",
      { credentials: "include" },
    );
  });

  it("rewrites URL objects that point at the local WebView origin", async () => {
    const { nativeFetch, fakeWindow } = installNativeWindow();
    const { installApiTransport } = await import("../src/services/apiTransport");

    installApiTransport();
    await fakeWindow.fetch(new URL("https://localhost/api/profile?fresh=1"));

    const [input, init] = nativeFetch.mock.calls[0];
    expect(input).toBeInstanceOf(URL);
    expect((input as URL).toString()).toBe(API_BASE_URL + "/api/profile?fresh=1");
    expect(init).toEqual({ credentials: "include" });
  });

  it("rewrites Request objects while preserving method, headers and body", async () => {
    const { nativeFetch, fakeWindow } = installNativeWindow();
    const { installApiTransport } = await import("../src/services/apiTransport");
    const request = new Request("https://localhost/api/progress", {
      method: "POST",
      headers: { "content-type": "application/json", "x-test": "preserved" },
      body: JSON.stringify({ snapshotId: "snapshot-123" }),
    });

    installApiTransport();
    await fakeWindow.fetch(request);

    const [input, init] = nativeFetch.mock.calls[0];
    expect(input).toBeInstanceOf(Request);
    const rewritten = input as Request;
    expect(rewritten.url).toBe(API_BASE_URL + "/api/progress");
    expect(rewritten.method).toBe("POST");
    expect(rewritten.headers.get("x-test")).toBe("preserved");
    expect(await rewritten.clone().text()).toBe(JSON.stringify({ snapshotId: "snapshot-123" }));
    expect(init).toEqual({ credentials: "include" });
  });

  it("keeps canonical absolute API URLs and includes credentials", async () => {
    const { nativeFetch, fakeWindow } = installNativeWindow();
    const { installApiTransport } = await import("../src/services/apiTransport");
    const url = API_BASE_URL + "/api/auth/get-session";

    installApiTransport();
    await fakeWindow.fetch(url);

    expect(nativeFetch).toHaveBeenCalledWith(url, { credentials: "include" });
  });

  it("does not rewrite non-API local or external requests", async () => {
    const { nativeFetch, fakeWindow } = installNativeWindow();
    const { installApiTransport } = await import("../src/services/apiTransport");

    installApiTransport();
    await fakeWindow.fetch("https://localhost/assets/app.js");
    await fakeWindow.fetch("https://cdn.example.test/image.webp");

    expect(nativeFetch.mock.calls[0]).toEqual(["https://localhost/assets/app.js", undefined]);
    expect(nativeFetch.mock.calls[1]).toEqual(["https://cdn.example.test/image.webp", undefined]);
  });

  it("preserves explicitly supplied API credential mode and installs only once", async () => {
    const { nativeFetch, fakeWindow } = installNativeWindow();
    const { installApiTransport } = await import("../src/services/apiTransport");

    installApiTransport();
    const installedFetch = fakeWindow.fetch;
    installApiTransport();
    await fakeWindow.fetch("/api/profile", { credentials: "omit" });

    expect(fakeWindow.fetch).toBe(installedFetch);
    expect(nativeFetch).toHaveBeenCalledWith(API_BASE_URL + "/api/profile", { credentials: "omit" });
  });
});
