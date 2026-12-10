/** Christmas Sale 2026. Mirrors CHRISTMAS_SALE in the shadcndeck-landing repo (src/lib/promo.ts): keep the
 * code, percent, and dismiss key in sync so the banner reads the same on both sites. ChartCN is served from the
 * same origin (www.shadcndeck.com/chartcn), so the shared dismiss key means closing the banner on either site
 * hides it on both. */
export const CHRISTMAS_SALE = {
  code: "CHRISTMAS35",
  percent: 35,
  dismissKey: "christmas-2026-bar-dismissed",
}

/** Set on <html> by the head script in layout.tsx (and on dismiss), hiding the bar via CSS before first paint so
 * a dismissed bar never flashes. */
export const CHRISTMAS_SALE_HIDDEN_ATTR = "data-christmas-sale-hidden"

/** Runs in the <head> script before paint. */
export const christmasSaleBootScript = `if(localStorage.getItem('${CHRISTMAS_SALE.dismissKey}')==='true'){document.documentElement.setAttribute('${CHRISTMAS_SALE_HIDDEN_ATTR}','')}`

export const dismissChristmasSale = () => {
  document.documentElement.setAttribute(CHRISTMAS_SALE_HIDDEN_ATTR, "")
  try {
    localStorage.setItem(CHRISTMAS_SALE.dismissKey, "true")
  } catch {
    // Storage unavailable: the bar still hides for this page view
  }
}

/** Clipboard API first, then the legacy execCommand path for browsers that block it. */
export const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const textarea = document.createElement("textarea")
    textarea.value = text
    textarea.setAttribute("readonly", "")
    textarea.style.position = "absolute"
    textarea.style.opacity = "0"
    document.body.appendChild(textarea)
    textarea.select()
    try {
      return document.execCommand("copy")
    } catch {
      return false
    } finally {
      document.body.removeChild(textarea)
    }
  }
}
