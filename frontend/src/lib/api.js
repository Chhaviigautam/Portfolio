// The Next.js rewrite avoids browser CORS issues with the Express API.
const API_URL = (process.env.NEXT_PUBLIC_API_URL || "/backend-api").replace(/\/$/, "");

export async function apiFetch(path, options) {
  const response = await fetch(`${API_URL}${path}`, options);
  const body = await response.json().catch(() => ({}));

  if (!response.ok) throw new Error(body.message || "Unable to complete the request.");
  return body;
}
