import { Caption } from '../Typography'
import type { CSSProperties } from 'react'
import type { Optional } from '@common-utils'
import type { FigureProps, FigureSource } from './Figure.types'
import './Figure.styles.css'

/**
 * An image with its caption, offered in as many sizes as it has sources for.
 *
 * @param props - what the figure is given.
 * @example
 * <Figure src="/shot.png" alt="The dashboard" caption="Signed in" />
 */
export const Figure = ({
    src,
    alt,
    caption,
    size = 'full',
    sources,
    onZoom,
    ariaLabel,
    className,
    style,
    bgColor,
}: FigureProps) => {
    const cls = `figure figure--${size}${onZoom ? ' figure--zoomable' : ''}${className ? ` ${className}` : ''}`

    const buildMedia = (source: FigureSource): Optional<string> => {
        const { minWidth, maxWidth } = source
        const conditions: string[] = []
        if (minWidth) conditions.push(`(min-width: ${minWidth})`)
        if (maxWidth) conditions.push(`(max-width: ${maxWidth})`)
        return conditions.join(' and ') || undefined
    }

    const image = sources ? (
        <picture>
            {sources.map((source) => (
                <source
                    key={source.src}
                    srcSet={source.src}
                    media={buildMedia(source)}
                    type={source.type}
                />
            ))}
            <img src={src} alt={alt} />
        </picture>
    ) : (
        <img src={src} alt={alt} />
    )

    const wrapperStyle: Optional<CSSProperties> = bgColor ? { backgroundColor: bgColor } : undefined

    return (
        <figure className={cls} aria-label={ariaLabel} style={style} onClick={onZoom}>
            <div className="figure__image-wrapper" style={wrapperStyle}>
                {image}
            </div>
            {caption && (
                <Caption as="figcaption" className="figure__caption">
                    {caption}
                </Caption>
            )}
        </figure>
    )
}
