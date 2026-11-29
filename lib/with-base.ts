/** GitHub Pages project site prefix. Next.js also applies this to its own assets. */
export const basePath = "/blork";

/** Prefix a root-absolute URL so public files and in-page links resolve under /blork/. */
export function withBase(path: string): string {
  if (!path.startsWith("/")) return path;
  if (path === basePath || path.startsWith(`${basePath}/`) || path.startsWith(`${basePath}#`)) return path;
  return `${basePath}${path}`;
}
