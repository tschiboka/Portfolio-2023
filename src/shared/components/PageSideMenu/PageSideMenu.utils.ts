/**
 * Scrolls the page back to its top, smoothly, so a long article can be left without hunting for it.
 *
 * @returns nothing — the scroll is the whole effect.
 */
const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })

export const PageSideMenuUtils = {
    scrollToTop,
}
