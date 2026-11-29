/** Bump the key when the promo changes so earlier dismissals don't hide it. */
export const PROMO_DISMISS_KEY = "promo-dismissed:black-friday-2026"
/** Set on <html> by the head script in layout.tsx (and on dismiss), hiding the
 * bar via CSS before paint so a dismissed bar never flashes. */
export const PROMO_DISMISSED_CLASS = "promo-dismissed"
