/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Regexp, isDefined, isEmpty, isInstanceOf } from '@common-utils'
import { WordConstants } from '@projects/WordDuelArena/common'
import { LetterWheelConstants } from './LetterWheel.constants'
import { WebSocketRequestType } from '../../Session.types'
import type { RefObject, TouchEvent } from 'react'
import type { Nullable } from '@common-utils'
import type {
    CreateHandleSendProps,
    CreateHandleTouchProps,
    LetterPosition,
    SubmitMoveParams,
    TouchState,
} from './LetterWheel.types'

type CalculateLetterPositionsProps = {
    letters: string[]
    containerRef: RefObject<Nullable<HTMLElement>>
}

/**
 * Where each letter sits on the wheel, as the transform that places it.
 *
 * @param letters - the letters, in the order they are drawn.
 * @param containerRef - the element the wheel is drawn inside.
 * @returns one position per letter, or none while the wheel is not laid out.
 */
const calculateLetterPositions = ({
    letters,
    containerRef,
}: CalculateLetterPositionsProps): LetterPosition[] => {
    if (!containerRef.current || isEmpty(letters)) return []

    // Get the wheel element (child of container) for accurate positioning
    const wheelEl = containerRef.current.querySelector('.letter-wheel')
    if (!wheelEl) return []

    const wheelRect = wheelEl.getBoundingClientRect()
    const size = wheelRect.width // width === height for circular wheel
    const centerX = size / 2
    const centerY = size / 2
    const radius = size / 2 - size / LetterWheelConstants.radiusInsetDivisor // Leave space for letter size
    const n = letters.length

    return letters.map((letter, index) => {
        const angle = (360 / n) * index
        const rad = (angle * Math.PI) / 180

        // Calculate position relative to wheel center
        const cx = centerX - radius * Math.cos(rad)
        const cy = centerY - radius * Math.sin(rad)

        const transform = `
            rotate(${angle}deg)
            translate(${-radius}px)
            rotate(${-angle}deg)
            translate(-50%, -50%)
        `

        return { letter, transform, cx, cy }
    })
}

type RecalculatePositionsProps = CalculateLetterPositionsProps & {
    setPositions: (positions: LetterPosition[]) => void
}

/**
 * Measures the wheel again and writes the positions it found.
 *
 * @param letters - the letters, in the order they are drawn.
 * @param containerRef - the element the wheel is drawn inside.
 * @param setPositions - the writer the wheel renders from.
 */
const recalculatePositions = ({
    letters,
    containerRef,
    setPositions,
}: RecalculatePositionsProps) => {
    if (!containerRef.current) return

    const newPositions = calculateLetterPositions({ letters, containerRef })
    setPositions(newPositions)
}

/**
 * The letter element under a touch.
 *
 * @param target - the element the touch landed on.
 * @returns the letter element, or `null` where the touch missed one.
 */
const getLetterComponent = (target: Nullable<Element>): Nullable<HTMLElement> => {
    const isLetter = isInstanceOf(target, HTMLElement) && isDefined(target.dataset.letterId)
    return isLetter ? target : null
}

/**
 * Sends the word the tray spells, where it is long enough, then clears the tray.
 *
 * @param letters - the letters touched so far.
 * @param send - the socket writer the word goes to.
 * @param setTouchState - the writer that clears the tray.
 */
const submitMove = ({ letters, send, setTouchState }: SubmitMoveParams) => {
    if (letters.length >= WordConstants.minLength)
        send({
            type: WebSocketRequestType.ATTEMPT_MOVE,
            payload: { attempt: letters },
        })

    setTouchState({ touchedIds: [], touchedLetters: '' })
}

/**
 * True where a key press ends the word rather than adding a letter.
 *
 * @param key - the key that was pressed.
 * @returns whether the key submits.
 */
const isSubmitKeyStroke = (key: string) => key === 'Enter' || key === 'Return' || key === ' '

/**
 * The tray's state after a touch, which adds the letter or takes the last one back.
 *
 * @param prevIds - the ids touched so far, in order.
 * @param prevLetters - the letters touched so far.
 * @param letter - the letter just touched.
 * @param id - the id of the letter just touched.
 * @returns the state the tray renders from.
 */
const getTouchState = (
    prevIds: number[],
    prevLetters: string,
    letter: string,
    id: number,
): TouchState => {
    const indexInStack = prevIds.indexOf(id)

    if (indexInStack === -1)
        return {
            touchedIds: [...prevIds, id],
            touchedLetters: prevLetters + letter,
        }
    else if (indexInStack === prevIds.length - 2)
        return {
            touchedIds: prevIds.slice(0, -1),
            touchedLetters: prevLetters.slice(0, -1),
        }

    return { touchedIds: prevIds, touchedLetters: prevLetters }
}

/**
 * The keydown listener that spells the word typed, letting backspace take a letter back.
 *
 * @param touchState - the tray as it stands.
 * @param setTouchState - the writer the listener updates the tray through.
 * @param send - the socket writer a finished word goes to.
 * @returns the listener to add to the window.
 */
const createHandleKeyPress =
    ({ touchState, setTouchState, send }: CreateHandleSendProps) =>
    (e: KeyboardEvent) => {
        const isLetter = e.key.length === 1 && Regexp.Letter.test(e.key)
        if (isLetter && touchState.touchedLetters.length < WordConstants.maxLength)
            setTouchState((prev) => ({
                ...prev,
                touchedLetters: prev.touchedLetters + e.key.toUpperCase(),
            }))
        if (e.key === 'Backspace')
            setTouchState((prev) => ({ ...prev, touchedLetters: prev.touchedLetters.slice(0, -1) }))
        if (isSubmitKeyStroke(e.key))
            submitMove({ letters: touchState.touchedLetters, send, setTouchState })
    }

/**
 * The touchstart listener that begins a word at the letter first touched.
 *
 * @param setTouchState - the writer the listener begins the tray through.
 * @returns the listener to add to the wheel.
 */
const createHandleTouchStart =
    ({ setTouchState }: CreateHandleTouchProps): EventListener =>
    (event: Event) => {
        const touchEvent = event as unknown as TouchEvent
        const touch = touchEvent.touches[0]
        const target = document.elementFromPoint(touch.clientX, touch.clientY)
        const letterComponent = getLetterComponent(target)

        if (letterComponent) {
            event.preventDefault()
            const ids = parseInt(letterComponent.dataset.letterId!)
            const letter = letterComponent.dataset.letter!
            setTouchState({ touchedIds: [ids], touchedLetters: letter })
        }
    }

/**
 * The touchmove listener that carries the word across the letters dragged over.
 *
 * @param setTouchState - the writer the listener extends the tray through.
 * @returns the listener to add to the wheel.
 */
const createHandleTouchMove =
    ({ setTouchState }: CreateHandleTouchProps): EventListener =>
    (event: Event) => {
        const touchEvent = event as unknown as TouchEvent
        const touch = touchEvent.touches[0]
        const target = document.elementFromPoint(touch.clientX, touch.clientY)
        const letterComponent = getLetterComponent(target)

        if (letterComponent) {
            event.preventDefault()
            const id = parseInt(letterComponent.dataset.letterId!)
            const letter = letterComponent.dataset.letter!

            setTouchState((prev) => getTouchState(prev.touchedIds, prev.touchedLetters, letter, id))
        }
    }

/**
 * The touchend listener that submits the word the drag spelled.
 *
 * @param touchState - the tray as it stands.
 * @param setTouchState - the writer that clears the tray.
 * @param send - the socket writer the word goes to.
 * @returns the listener to add to the wheel.
 */
const createHandleTouchEnd =
    ({ touchState, setTouchState, send }: CreateHandleSendProps): EventListener =>
    () =>
        submitMove({ letters: touchState.touchedLetters, send, setTouchState })

export const LetterWheelUtils = {
    calculateLetterPositions,
    recalculatePositions,
    getLetterComponent,
    submitMove,
    isSubmitKeyStroke,
    getTouchState,
    createHandleKeyPress,
    createHandleTouchStart,
    createHandleTouchMove,
    createHandleTouchEnd,
}
