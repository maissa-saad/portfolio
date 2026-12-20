/*
  Prefix for links to files in /public (like the CV). It is empty on Vercel and
  "/portfolio" on GitHub Pages, where the site does not live at the root.
  next/link adds the prefix by itself, but a plain <a href> does not.
*/
export function withBase(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
