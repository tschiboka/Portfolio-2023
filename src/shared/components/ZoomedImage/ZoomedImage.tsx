/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { ReactNode, useEffect } from 'react'
import type { VoidFunction } from '@common-utils'
import './ZoomedImage.scss'

type ZoomedImageProps = {
    children: ReactNode
    bgColor?: string
    handleClick: VoidFunction
    handleEscKeyPress: VoidFunction
}

/**
 * The enlarged image layer, which closes on a click or on Escape.
 *
 * @param props - the image, the backdrop colour, and the two ways out.
 * @example
 * <ZoomedImage handleClick={close} handleEscKeyPress={close}>
 *     <img src={src} alt={alt} />
 * </ZoomedImage>
 */
export const ZoomedImage = ({
    children,
    handleClick,
    handleEscKeyPress,
    bgColor,
}: ZoomedImageProps) => {
    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') handleEscKeyPress()
        }

        window.addEventListener('keydown', handleEscape)
        return () => window.removeEventListener('keydown', handleEscape)
    }, [handleEscKeyPress])

    return (
        <div
            className="ZoomedImage"
            onClick={(e) => {
                e.stopPropagation()
                handleClick()
            }}
            style={bgColor ? { backgroundColor: bgColor } : undefined}
        >
            {children}
        </div>
    )
}
