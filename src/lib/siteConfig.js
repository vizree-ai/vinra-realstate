export const CANONICAL_SITE_URL = "https://www.vinraestates.com";

/**
 * Returns the canonical Vinra Estates origin and prevents misconfigured
 * environment variables (such as vinragroup.com) from overriding it.
 */
export function getVinraEstatesOrigin() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return CANONICAL_SITE_URL;

  try {
    const parsed = new URL(raw);
    if (parsed.hostname === "www.vinraestates.com") {
      return parsed.origin;
    }
  } catch {
    // Ignore malformed env values and use the canonical domain
  }

  return CANONICAL_SITE_URL;
}
