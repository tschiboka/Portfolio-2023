/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { useRef, useEffect } from 'react'
import { CanvasHooks } from '@common-utils'
import { ClockData, ClockUtils } from '..'

type ClockFaceCanvasProps = { clock: ClockData }

/**
 * The clock's face, drawn onto a canvas at the size the screen gives it.
 *
 * @param props - the moment the hands show.
 * @example
 * <ClockFaceCanvas clock={clock} />
 */
export const ClockFaceCanvas = ({ clock }: ClockFaceCanvasProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const canvas = CanvasHooks.useCanvas(canvasRef)
    const { ctx, width, height } = canvas
    ctx?.clearRect(0, 0, width, height)

    useEffect(() => {
        if (ctx) {
            ClockUtils.drawGrooves(canvas)
            ClockUtils.drawHands(clock, canvas)
        }
    }, [clock, ctx, canvas])

    return <canvas className="ClockFaceCanvas" ref={canvasRef} width={300} height={150} />
}
