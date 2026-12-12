
const configuredApiUrl =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "http://localhost:4000";
const API_BASE_URL = `${configuredApiUrl.replace(/\/+$/, "").replace(/\/api$/i, "")}/api`;

export function apiUrl(endpoint: string): string {
  const normalizedEndpoint = endpoint.replace(/^\/api(?=\/|$)/i, "");
  return `${API_BASE_URL}${normalizedEndpoint.startsWith("/") ? normalizedEndpoint : `/${normalizedEndpoint}`}`;
}

type ApiOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
};

export async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {}
): Promise<T> {
  const response = await fetch(apiUrl(endpoint), {
    method: options.method ?? "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body:
      options.body !== undefined
        ? JSON.stringify(options.body)
        : undefined,
    cache: "no-store",
  });

  const responseText = await response.text();
  const result = responseText ? JSON.parse(responseText) : null;

  if (!response.ok) {
    throw new Error(
      result && typeof result.message === "string"
        ? result.message
        : "Something went wrong."
    );
  }

  return result as T;
}
