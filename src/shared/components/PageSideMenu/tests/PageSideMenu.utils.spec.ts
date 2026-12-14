import { describe, expect, it, vi } from 'vitest'
import { PageSideMenuUtils } from '../PageSideMenu.utils'

describe('scrollToTop', () =>
    it('should scroll the window to its top, smoothly', () => {
        const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)

        PageSideMenuUtils.scrollToTop()

        expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'smooth' })
    }))
