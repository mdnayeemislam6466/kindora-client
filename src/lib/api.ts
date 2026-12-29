
const API =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

type ApiErrorBody = {
  message?: string;
  error?: string;
};

export async function api<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  let token: string | null = null;

  try {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "";

    const tokenResponse = await fetch(`${appUrl}/api/auth/token`, {
      credentials: "include",
      cache: "no-store",
    });

    if (tokenResponse.ok) {
      const tokenData = await tokenResponse.json();
      token = typeof tokenData.token === "string"
        ? tokenData.token
        : null;
    }
  } catch {
    // Public API requests may continue without an authentication token.
  }

  const headers = new Headers(options.headers);

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let response: Response;

  try {
    response = await fetch(`${API}${path}`, {
      ...options,
      headers,
      credentials: "include",
      cache: "no-store",
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw error;
    }

    throw new Error(
      "Unable to connect to the server. Please check your internet connection."
    );
  }

  const responseText = await response.text();

  let body: unknown = {};

  if (responseText) {
    try {
      body = JSON.parse(responseText);
    } catch {
      body = { message: responseText };
    }
  }

  if (!response.ok) {
    const errorBody = body as ApiErrorBody;

    const message =
      errorBody.message ||
      errorBody.error ||
      `Request failed with status ${response.status}.`;

    throw new Error(message);
  }

  return body as T;
}
