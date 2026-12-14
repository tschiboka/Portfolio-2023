import { useEffect, RefObject, Dispatch, SetStateAction } from 'react'
import { LetterPosition, TouchState } from './LetterWheel.types'
import { LetterWheelUtils } from './LetterWheel.utils'
import { WebSocketRequest } from '../../Session.types'
import type { Dictionary, Nullable } from '@common-utils'

type UseListenersProps = {
    containerRef: RefObject<Nullable<HTMLDivElement>>
    wheelRef: RefObject<Nullable<HTMLDivElement>>
    inputLetters: string
    allowKeyboardInput: boolean
    touchState: TouchState
    setTouchState: Dispatch<SetStateAction<TouchState>>
    setPositions: Dispatch<SetStateAction<LetterPosition[]>>
    send: (msg: WebSocketRequest) => void
}

/**
 * The listeners the wheel lives on: the keyboard that spells, the resize that re-measures it, and the touch that drags across it.
 *
 * @param props - the refs it reads, the letters it draws, and the state it writes back.
 */
const useListeners = ({
    containerRef,
    wheelRef,
    inputLetters,
    touchState,
    allowKeyboardInput,
    setPositions,
    setTouchState,
    send,
}: UseListenersProps) => {
    // Keyboard
    useEffect(() => {
        if (!allowKeyboardInput) return
        const handler = LetterWheelUtils.createHandleKeyPress({
            touchState,
            setTouchState,
            send,
        })
        window.addEventListener('keydown', handler)

        return () => window.removeEventListener('keydown', handler)
    }, [allowKeyboardInput, touchState, send, setTouchState])

    // Resize
    useEffect(() => {
        const updatePositions = () =>
            LetterWheelUtils.recalculatePositions({
                letters: inputLetters.split(''),
                containerRef,
                setPositions,
            })
        updatePositions()
        window.addEventListener('resize', updatePositions)

        return () => window.removeEventListener('resize', updatePositions)
    }, [inputLetters, containerRef, setPositions])

    // Touch
    useEffect(() => {
        const wheel = wheelRef.current
        if (!wheel) return

        const handlers: Dictionary<EventListener> = {
            touchstart: LetterWheelUtils.createHandleTouchStart({ setTouchState }),
            touchmove: LetterWheelUtils.createHandleTouchMove({ setTouchState }),
            touchend: LetterWheelUtils.createHandleTouchEnd({ touchState, setTouchState, send }),
        }

        Object.entries(handlers).forEach(([event, handler]) =>
            wheel.addEventListener(event, handler),
        )

        return () =>
            Object.entries(handlers).forEach(([event, handler]) =>
                wheel.removeEventListener(event, handler),
            )
    }, [touchState, setTouchState, send, wheelRef])
}

export const LetterWheelHooks = {
    useListeners,
}
