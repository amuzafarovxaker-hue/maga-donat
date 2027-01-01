
const DONATIX_URL = "https://donatix.tj/api/v1";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Санҷиши сервер
    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        message: "MAGA DONAT Worker is running"
      });
    }

    // Пайвастшавӣ ба Donatix
    if (
      url.pathname === "/api/donatix/categories" ||
      url.pathname === "/api/donatix/products"
    ) {
      if (request.method !== "GET") {
        return Response.json(
          { ok: false, error: "Method not allowed" },
          { status: 405 }
        );
      }

      if (!env.DONATIX_KEY) {
        return Response.json(
          { ok: false, error: "DONATIX_KEY missing" },
          { status: 500 }
        );
      }

      const endpoint = url.pathname.replace(
        "/api/donatix",
        ""
      );

      const apiUrl = new URL(DONATIX_URL + endpoint);
      apiUrl.search = url.search;

      try {
        const response = await fetch(apiUrl.toString(), {
          method: "GET",
          headers: {
            "X-API-Key": env.DONATIX_KEY
          }
        });

        const body = await response.text();

        return new Response(body, {
          status: response.status,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store"
          }
        });
      } catch (error) {
        return Response.json(
          { ok: false, error: "Donatix connection failed" },
          { status: 502 }
        );
      }
    }

    // Саҳифаи асосии сайт
    return env.ASSETS.fetch(request);
  }
};
