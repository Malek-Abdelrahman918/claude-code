// Meta Pixel conversion events.
//
// window.fbq only exists after the visitor has pressed "Accept" in the cookie notice
// (see components/MetaPixel.tsx), so these calls do nothing for visitors who declined,
// for visitors who haven't chosen yet, and on Vercel previews or localhost.
// No personal details (name, email, phone, form answers) are ever sent with an event.

type StandardEvent = "Lead" | "Schedule" | "Contact";

export function trackEvent(name: StandardEvent, params?: Record<string, string>) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  try {
    window.fbq("track", name, params ?? {});
  } catch {
    /* tracking must never break the page */
  }
}
