import { useCallback, useEffect, useRef, useState } from 'react'
import type {
    FullScreenDocument,
    FullScreenElement,
    Orientation,
    VisibilityEntry,
} from './Browser.types'

/** The width below which the layout is drawn as a phone. */
const MOBILE_BREAKPOINT = 1024

/**
 * Full-screen control over one element: the ref it reads and the call that asks the browser for it.
 *
 * @template T - the element the screen is taken over.
 * @returns the element's ref, whether it is full-screen, and the call that asks.
 */
const useFullScreen = <T extends HTMLElement>() => {
    const ref = useRef<T>(null)
    const [isFullscreen, setIsFullscreen] = useState(false)

    useEffect(() => {
        const handleFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement)

        document.addEventListener('fullscreenchange', handleFullscreenChange)
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
    }, [])

    const enterFullScreen = useCallback(() => {
        const el = ref.current
        if (!el) return

        const fullEl = el as FullScreenElement
        if (fullEl.requestFullscreen) void fullEl.requestFullscreen()
        else if (fullEl.webkitRequestFullscreen) void fullEl.webkitRequestFullscreen()
        else if (fullEl.msRequestFullscreen) void fullEl.msRequestFullscreen()
    }, [])

    const exitFullScreen = useCallback(() => {
        const fullDoc = document as FullScreenDocument
        if (fullDoc.exitFullscreen) void fullDoc.exitFullscreen()
        else if (fullDoc.webkitExitFullscreen) void fullDoc.webkitExitFullscreen()
        else if (fullDoc.msExitFullscreen) void fullDoc.msExitFullscreen()
    }, [])

    return { ref, enterFullScreen, exitFullScreen, isFullscreen }
}

/**
 * The same array, kept by reference until its contents change, so a caller passing a new array
 * on every render does not re-render on identity alone.
 *
 * @template T - the element the list holds.
 * @param elements - the elements to keep stable.
 * @returns the last array whose contents changed.
 */
const useStableElements = <T extends Element>(elements: T[]): T[] => {
    const ref = useRef(elements)

    /* eslint-disable react-hooks/refs -- caching the previous elements is the documented
       use of a ref during render; it never feeds output on its own, it only keeps identity. */
    if (elements.length !== ref.current.length || elements.some((el, i) => el !== ref.current[i]))
        ref.current = elements

    return ref.current
    /* eslint-enable react-hooks/refs */
}

/**
 * Tracks viewport visibility of the given DOM elements via `IntersectionObserver`.
 *
 * @template T - the element observed.
 * @param elements - DOM elements to observe.
 * @returns An array of {@link VisibilityEntry} objects, one per element, in the same order.
 *
 * @example
 * ```tsx
 * const visibility = BrowserHooks.useIsVisible(elements)
 * visibility.forEach(({ element, isVisible }) => {
 *     console.log(element.id, isVisible)
 * })
 * ```
 */
const useIsVisible = <T extends Element>(elements: T[]): VisibilityEntry<T>[] => {
    const stableElements = useStableElements(elements)
    const [visibility, setVisibility] = useState<VisibilityEntry<T>[]>(() =>
        stableElements.map((element) => ({ element, isVisible: false })),
    )

    useEffect(() => {
        const observer = new IntersectionObserver((entries) =>
            setVisibility((prev) => {
                const next = prev.map((v) => ({ ...v }))

                entries.forEach((entry) => {
                    const index = stableElements.indexOf(entry.target as T)
                    if (index !== -1)
                        next[index] = {
                            element: stableElements[index],
                            isVisible: entry.isIntersecting,
                        }
                })

                return next
            }),
        )

        // eslint-disable-next-line react-hooks/set-state-in-effect -- clears the flags when the observed set changes
        setVisibility(stableElements.map((element) => ({ element, isVisible: false })))
        stableElements.forEach((el) => observer.observe(el))

        return () => observer.disconnect()
    }, [stableElements])

    return visibility
}

/**
 * The screen's orientation, and whether it is a phone holding it.
 *
 * @returns the orientation it reads, and the mobile flag that decides the layout.
 */
const useOrientation = () => {
    const [orientation, setOrientation] = useState<Orientation>(
        window.innerHeight > window.innerWidth ? 'portrait' : 'landscape',
    )
    const [isMobile, setIsMobile] = useState(window.innerWidth <= MOBILE_BREAKPOINT)

    useEffect(() => {
        const handleResize = () => {
            setOrientation(window.innerHeight > window.innerWidth ? 'portrait' : 'landscape')
            setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT)
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return { orientation, isMobile }
}

export const BrowserHooks = { useFullScreen, useIsVisible, useOrientation }
