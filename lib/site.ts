/** Vercel fills this in with the live domain (custom domain first), so link previews always point at the real site. */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = host ? `https://${host}` : "http://localhost:3000";
