
const API_BASE = "/api/donatix";

async function request(path) {
  const response = await fetch(`${API_BASE}${path}`);

  if (!response.ok) {
    throw new Error("Хатои пайвастшавӣ ба сервер");
  }

  const data = await response.json();

  if (!data.ok) {
    throw new Error(data.error || "Donatix API error");
  }

  return data;
}

// Гирифтани категорияҳо
export async function getCategories() {
  const data = await request("/categories");
  return data.items || [];
}

// Гирифтани маҳсулот
export async function getProducts(options = {}) {
  const params = new URLSearchParams();

  if (options.kind) params.set("kind", options.kind);
  if (options.categoryId) {
    params.set("category_id", options.categoryId);
  }
  if (options.q) params.set("q", options.q);

  const query = params.toString();

  const data = await request(
    `/products${query ? `?${query}` : ""}`
  );

  return data.items || [];
}
