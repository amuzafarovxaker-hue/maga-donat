
const DONATIX_URL = "https://donatix.tj/api/v1";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Health check
    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        message: "MAGA DONAT Worker is running"
      });
    }

    // Donatix API
    if (url.pathname.startsWith("/api/donatix/")) {
      if (request.method !== "GET") {
        return Response.json(
          { ok: false, error: "Method not allowed" },
          { status: 405 }
        );
      }

      const endpoint = url.pathname.replace(
        "/api/donatix", ""
      );

      if (!["/categories", "/products"].includes(endpoint)) {
        return Response.json(
          { ok: false, error: "Not found" },
          { status: 404 }
        );
      }

      if (!env.DONATIX_KEY) {
        return Response.json(
          { ok: false, error: "API key missing" },
          { status: 500 }
        );
      }

      const apiUrl = new URL(DONATIX_URL + endpoint);
      apiUrl.search = url.search;

      const response = await fetch(apiUrl, {
        headers: {
          "X-API-Key": env.DONATIX_KEY
        }
      });

      return new Response(await response.text(), {
        status: response.status,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store"
        }
      });
    }

    return env.ASSETS.fetch(request);
  }
};
