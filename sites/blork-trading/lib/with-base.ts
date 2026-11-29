/** GitHub Pages path for this site: /<repo>/<folder>. */
export const basePath = "/blork/blork-trading";

/** Prefix a root-absolute URL so public files and in-page links resolve under the site path. */
export function withBase(path: string): string {
  if (!path.startsWith("/")) return path;
  if (path === basePath || path.startsWith(`${basePath}/`) || path.startsWith(`${basePath}#`)) return path;
  return `${basePath}${path}`;
}
