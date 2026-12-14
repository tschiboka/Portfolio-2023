/* eslint-disable standards/matching-spec -- TODO [0012] check the convention */
import { isValidElement } from 'react'
import { isArray, isBoolean, isNonEmpty, isNullish, isNumber, isString } from '@common-utils'
import type { FC, ReactElement, ReactNode } from 'react'
import type { Optional } from '@common-utils'

/** React symbol for a fragment, so one is recognised without being imported again. */
const FRAGMENT_TYPE = Symbol.for('react.fragment')

/**
 * One declared part of the table, named so the row can find it among its children.
 *
 * @template P - the part's props.
 * @param displayName - the name it is found under.
 * @param Component - the part itself.
 * @returns the part, carrying the name it declares.
 */
const createSlot = <P extends object>(displayName: string, Component: FC<P>) => {
    const Slot: FC<P> = (props) => <Component {...props} />
    Slot.displayName = displayName
    return Slot
}

/**
 * The children as one flat list, fragments and nested arrays unwrapped.
 *
 * @param node - what the caller declared as children.
 * @returns the same children, in order, with nothing wrapping them.
 */
const flattenChildren = (node: ReactNode): ReactNode[] => {
    if (isNullish(node) || isString(node) || isNumber(node) || isBoolean(node)) return [node]
    if (isArray(node)) return (node as ReactNode[]).flatMap(flattenChildren)
    if (isValidElement(node) && (node.type as unknown) === FRAGMENT_TYPE)
        return flattenChildren(((node as ReactElement).props as { children?: ReactNode }).children)

    return [node]
}

/**
 * The slot name an element declares.
 *
 * @param node - one child, which may or may not be a slot.
 * @returns the name it carries, or nothing where it declares none.
 */
const getSlotName = (node: ReactNode): Optional<string> => {
    if (!isValidElement(node)) return undefined
    return ((node as ReactElement).type as { displayName?: string }).displayName
}

/**
 * The children that were declared under one slot's name.
 *
 * @param children - what the table was given.
 * @param slotName - the part being looked for.
 * @returns those children, flattened.
 */
const extractSlot = (
    children: ReactNode,
    slotName: string,
): { slot: ReactNode; rest: ReactNode[] } => {
    const flat = flattenChildren(children)
    const slots = flat.filter((child) => getSlotName(child) === slotName)
    const rest = flat.filter((child) => getSlotName(child) !== slotName)

    return { slot: isNonEmpty(slots) ? slots[0] : undefined, rest }
}

export const TableSlotsUtils = { createSlot, extractSlot }
