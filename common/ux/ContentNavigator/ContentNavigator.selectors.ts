/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { Arrays, Browser, hasLength } from '@common-utils'
import type { RefObject } from 'react'
import type { Nullable } from '@common-utils'
import type { VisibilityEntry } from '@common-utils/Browser'
import type { Heading } from './ContentNavigator.types'

/** How far down the page a heading counts as scrolled past, so it opens its section. */
const HEADER_OFFSET = 100

/**
 * The headings the viewport is currently showing.
 *
 * @param entries - the headings' visibility entries.
 * @returns those entries on screen.
 */
const getVisibleHeaderEntries = (entries: VisibilityEntry<Element>[]) =>
    entries
        .map(({ element, isVisible }) => ({
            id: element.id,
            text: element.textContent || '',
            level: parseInt(element.tagName.substring(1)),
            isVisible,
        }))
        .filter(({ text }) => hasLength(text.trim()))

/**
 * The heading elements the article holds, down to the depth the navigator shows.
 *
 * @param contentRef - the element the article is rendered in.
 * @param depth - how many heading levels to include.
 * @returns the heading nodes, in reading order.
 */
const getHeadingNodes = (
    contentRef: RefObject<Nullable<HTMLDivElement>>,
    depth: number,
): Element[] => {
    if (!contentRef.current) return []

    const selectors = Arrays.generate(depth, (i) => `h${i + 1}[data-toc]`).join(', ')

    const nodes = Array.from(contentRef.current.querySelectorAll(selectors))
    const usedSlugs = new Map<string, number>()
    nodes.forEach((node) => {
        if (!node.id) {
            const base = Browser.slugify(node.textContent || '') || 'heading'
            const count = usedSlugs.get(base) ?? 0
            node.id = count === 0 ? base : `${base}-${count}`
            usedSlugs.set(base, count + 1)
        }
    })

    return nodes
}

/**
 * The heading the reader is currently inside.
 *
 * @param elems - the headings the article holds.
 * @returns whichever is active.
 */
const getActiveHeaders = (elems: Element[]) => {
    if (!hasLength(elems)) return new Set<number>()

    const vh = window.innerHeight
    const tops = elems.map((element) => element.getBoundingClientRect().top)

    // Current section: last heading scrolled past the top
    const sectionIndex = tops.reduce((last, top, i) => (top <= HEADER_OFFSET ? i : last), 0)

    // Also add all headings physically in the viewport
    const visibleIndices = tops.flatMap((top, i) => (top >= 0 && top <= vh ? [i] : []))

    return new Set([sectionIndex, ...visibleIndices])
}

/**
 * The shallowest heading level the page carries, which is where the tree starts.
 *
 * @param headings - the headings the page declares.
 * @returns the smallest level among them.
 */
function minLevel(headings: Heading[]): number {
    return Math.min(...headings.map((h) => h.level))
}

export const ContentNavigatorSelectors = {
    getVisibleHeaderEntries,
    getHeadingNodes,
    getActiveHeaders,
    minLevel,
}
