// Shared by Next's rewrites, server-side requests and the connection check.
export function wordpressOrigin(env = process.env) {
  const remote = env.WOO_URL?.trim();
  if (!remote) throw new Error("Configure WOO_URL in .env.local with the remote WordPress HTTPS origin.");
  const url = new URL(remote);
  if (url.protocol !== "https:" || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash ||
      /^(localhost\.?|.*\.localhost\.?|127\..*|\[::1\]|0\.0\.0\.0)$/.test(url.hostname)) {
    throw new Error("WOO_URL must be a remote HTTPS origin without credentials, path, query or fragment.");
  }
  return url.origin;
}
