/** Prefix a root-relative path ("/pokemon-unbound/") with the site's base path (e.g. "/gaming-central"). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return path.startsWith("/") && !path.startsWith("//") ? `${base}${path}` : path;
}
