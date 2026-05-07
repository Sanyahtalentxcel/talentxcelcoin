function isLocalhostRequest(request: Request) {
  const host = new URL(request.url).hostname;
  return process.env.ADMIN_LOCAL_BYPASS !== "false" && ["localhost", "127.0.0.1", "::1"].includes(host);
}

export function isAdminRequest(request: Request) {
  if (isLocalhostRequest(request)) return true;

  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  const auth = request.headers.get("authorization");

  if (!username || !password || !auth?.startsWith("Basic ")) return false;

  try {
    const [user, pass] = atob(auth.slice(6)).split(":");
    return user === username && pass === password;
  } catch {
    return false;
  }
}

export function adminUnauthorized() {
  return Response.json(
    { ok: false, error: "Admin authentication required." },
    { status: 401, headers: { "WWW-Authenticate": 'Basic realm="TalentXcel Admin"' } }
  );
}
