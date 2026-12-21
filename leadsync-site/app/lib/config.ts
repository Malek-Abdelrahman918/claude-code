// Central configuration for the booking funnel.
//
// Everything a person might need to change lives here or in environment variables:
//   NEXT_PUBLIC_CALENDLY_URL    your Calendly event link (https://calendly.com/...)
//   NEXT_PUBLIC_VSL_EMBED_URL   embed URL from YouTube / Vimeo / Loom / Wistia
//   NEXT_PUBLIC_VSL_VIDEO_URL   direct https link to an .mp4/.webm file you host
//   NEXT_PUBLIC_VSL_POSTER_URL  optional poster image for a direct video file
//   NEXT_PUBLIC_META_PIXEL_ID   your Meta (Facebook) Pixel ID, digits only
// NEXT_PUBLIC_* values are public by design (they ship to the browser) and are
// read at build time, so redeploy after changing them. None of them is a secret.

/** Every primary "Book a Discovery Call" button points here (the dedicated booking page). */
export const BOOKING_PATH = "/book";

/** Fallback contact routes shown if online booking is unavailable. */
// Temporary address while the useleadsync.com mailboxes are closed. Every page reads this value.
export const CONTACT_EMAIL = "malekabdelrahmanco@gmail.com";
export const WHATSAPP_URL = "https://wa.me/201142339381";

function parseHttps(raw: string | undefined): URL | null {
  if (!raw || !raw.trim()) return null;
  try {
    const url = new URL(raw.trim());
    return url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

/** Only official Calendly hosts are accepted. Returns null when unset or invalid. */
export function parseCalendlyUrl(raw: string | undefined): string | null {
  const url = parseHttps(raw);
  if (!url) return null;
  const host = url.hostname.toLowerCase();
  if (host !== "calendly.com" && !host.endsWith(".calendly.com")) return null;
  return url.toString();
}

// Iframe embeds are limited to these providers so a typo or bad value can never
// put an arbitrary page inside the site.
const EMBED_HOSTS = new Set([
  "www.youtube-nocookie.com",
  "www.youtube.com",
  "player.vimeo.com",
  "www.loom.com",
  "fast.wistia.net",
  "fast.wistia.com",
]);

/** Accepts only https URLs from known video hosts; strips any autoplay parameter. */
export function parseVslEmbedUrl(raw: string | undefined): string | null {
  const url = parseHttps(raw);
  if (!url || !EMBED_HOSTS.has(url.hostname.toLowerCase())) return null;
  url.searchParams.delete("autoplay");
  return url.toString();
}

/** Direct video file: any https URL. Returns null when unset or invalid. */
export function parseVslFileUrl(raw: string | undefined): string | null {
  return parseHttps(raw)?.toString() ?? null;
}

export const CALENDLY_URL = parseCalendlyUrl(process.env.NEXT_PUBLIC_CALENDLY_URL);
export const VSL_EMBED_URL = parseVslEmbedUrl(process.env.NEXT_PUBLIC_VSL_EMBED_URL);
// With no env value set, the overview video shipped in /public is used.
const customVideoUrl = parseVslFileUrl(process.env.NEXT_PUBLIC_VSL_VIDEO_URL);
export const VSL_VIDEO_URL = customVideoUrl ?? "/leadsync-overview.mp4";
export const VSL_POSTER_URL =
  parseVslFileUrl(process.env.NEXT_PUBLIC_VSL_POSTER_URL) ??
  (customVideoUrl ? null : "/leadsync-overview-poster.jpg");

/** Meta Pixel ID: digits only. Unset or malformed means the Pixel and its consent notice are off. */
function parsePixelId(raw: string | undefined): string | null {
  const id = raw?.trim() ?? "";
  return /^\d{8,20}$/.test(id) ? id : null;
}
export const META_PIXEL_ID = parsePixelId(process.env.NEXT_PUBLIC_META_PIXEL_ID);

/**
 * The Pixel only ever runs on the real website, never on Vercel previews or localhost, so test
 * visits can't pollute your ad data. Add a host here if you add another production domain.
 */
const PIXEL_HOSTS = new Set(["useleadsync.com", "www.useleadsync.com"]);
export function isPixelHost(hostname: string): boolean {
  return PIXEL_HOSTS.has(hostname.toLowerCase());
}

/** Storage key and event shared by the consent notice and the footer "Cookie settings" button. */
export const CONSENT_KEY = "leadsync-consent-v1";
export const CONSENT_REOPEN_EVENT = "leadsync:cookie-settings";
