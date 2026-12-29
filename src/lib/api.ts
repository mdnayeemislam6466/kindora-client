const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || ""}/api/auth/token`, { credentials: "include" })
    .then(r => r.ok ? r.json() : null).catch(() => null);
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  if (token?.token) headers.set("Authorization", `Bearer ${token.token}`);
  const res = await fetch(`${API}${path}`, { ...options, headers, credentials: "include", cache: "no-store" });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.message || "Something went wrong");
  return body as T;
}
