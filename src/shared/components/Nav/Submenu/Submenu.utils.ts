/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Maybe } from 'monet'
import { Coordinates, SubmenuState } from '../Nav.types'

/**
 * Finds the open submenu's parent in the page, and reads where it sits.
 *
 * @param parentLabel - the label the parent was rendered under, if there is one.
 * @returns the parent's x position with a zeroed y, or both zeroed where it cannot be found.
 */
const findParentMenuCoords = (parentLabel?: string): Coordinates =>
    Maybe.fromNull(parentLabel)
        .map((label) => {
            const elem = document.getElementById(label)
            const rect = elem?.getBoundingClientRect()
            return rect ? { x: rect.x, y: 0 } : { x: 0, y: 0 }
        })
        .orSome({ x: 0, y: 0 })

/**
 * True where the label names the submenu one level up in the stack.
 *
 * @param label - the item's label.
 * @param stack - the submenus opened so far.
 * @returns whether the label is the parent of the deepest open submenu.
 */
const isParentMenu = (label: string, stack: SubmenuState[]) => stack[1]?.parentLabel === label

export const SubmenuUtils = { findParentMenuCoords, isParentMenu }
