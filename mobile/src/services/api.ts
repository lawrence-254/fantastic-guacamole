
import {
  clearAccessToken,
  getAccessToken,
} from "./token-storage";

export const API_URL =
  process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:8000/api";

type ApiOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  authenticated?: boolean;
};

export async function apiRequest<T>(
  path: string,
  options: ApiOptions = {},
): Promise<T> {
  const requiresAuth = options.authenticated !== false;
  const token = requiresAuth ? await getAccessToken() : null;

  const response = await fetch(`${API_URL}${path}`, {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(options.body !== undefined
      ? { body: JSON.stringify(options.body) }
      : {}),
  });


  if (!response.ok) {
    let message = `Request failed (${response.status}).`;

    try {
      const data: unknown = await response.json();

      if (
        typeof data === "object" &&
        data !== null &&
        "detail" in data &&
        typeof data.detail === "string"
      ) {
        message = data.detail;
      }
    } catch {
      // Keep the fallback message.
    }

    if (response.status === 401 && token) {
      await clearAccessToken();
    }

    throw new Error(message);
  }


  return response.json() as Promise<T>;
}
