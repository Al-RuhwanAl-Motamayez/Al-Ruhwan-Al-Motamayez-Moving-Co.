// Base-URL helper — GitHub Pages hosts the site under /<repo-name>/
const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

/** Prefix an absolute-style path ('/images/x.png') with the site base. */
export const u = (p: string) => `${base}/${p.replace(/^\/+/, '')}`;
