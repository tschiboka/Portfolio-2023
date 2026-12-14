/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { ReactNode } from 'react'
import { TbZoomOutFilled } from 'react-icons/tb'
import { AppHooks } from '@shared-context'
import { Figure as UxFigure } from '@common-ux'
import { ZoomedImage } from '../ZoomedImage'
import { InlineReference } from '../../../portfolio/Article/components/InlineReference'
import type { FigureSize } from '@common-ux/Figure/Figure.types'
import type { Reference } from '../../../portfolio/Article/components/References'
import './Figure.scss'

type FigureProps = {
    image: string
    className?: string
    alt: string
    caption?: string
    zoomAllowed?: boolean
    reference?: Reference
    bgColor?: string
    size?: FigureSize
}

/**
 * The article's illustration: caption, optional reference, and a zoom overlay when allowed.
 *
 * @param props - the image and its alt text, with the caption, reference and size to show it at.
 * @example
 * <Figure image={src} alt="The studio" caption="Where it started" />
 */
export const Figure = ({
    image,
    className,
    alt,
    caption,
    zoomAllowed = true,
    reference,
    bgColor,
    size,
}: FigureProps) => {
    const { setOverlayVisible, setOverlayContent, setMainMenuVisible, setSubMenuVisible } =
        AppHooks.useContext()

    const displayZoomOverlay = () => {
        const closeZoom = () => {
            setOverlayContent(null)
            setOverlayVisible(false)
            setMainMenuVisible(true)
            setSubMenuVisible(true)
        }
        if (zoomAllowed) {
            setOverlayVisible(true)
            setMainMenuVisible(false)
            setSubMenuVisible(false)
        }

        const content: ReactNode = (
            <ZoomedImage handleClick={closeZoom} handleEscKeyPress={closeZoom} bgColor={bgColor}>
                <img src={image} alt={alt} />
                <TbZoomOutFilled className="Figure__icon Figure__icon--close" />
            </ZoomedImage>
        )

        setOverlayContent(content)
    }

    const captionContent = caption ? (
        <>
            {caption}
            {reference && <InlineReference reference={reference} />}
        </>
    ) : undefined

    return (
        <UxFigure
            src={image}
            alt={alt}
            caption={captionContent}
            onZoom={zoomAllowed ? displayZoomOverlay : undefined}
            className={`Figure${className ? ` ${className}` : ''}`}
            bgColor={bgColor}
            size={size}
        />
    )
}
