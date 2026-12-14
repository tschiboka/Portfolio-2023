import { Typography } from './Typography'
import type { HeadingLevel, HeadingProps, TypographySize } from './Typography.types'

/**
 * A heading, sized and weighted from the type scale.
 *
 * @param props - what the element is given.
 * @example
 * <Heading />
 */
export const Heading = ({ as = 'h2', size, weight = 'bold', ...rest }: HeadingProps) => {
    const defaultSize: Record<HeadingLevel, TypographySize> = {
        h1: '2xl',
        h2: 'lg',
        h3: 'lg',
        h4: 'md',
        h5: 'md',
        h6: 'sm',
    }

    return (
        <Typography
            as={as}
            size={size ?? defaultSize[as]}
            weight={weight}
            includeInTableOfContents
            {...rest}
        />
    )
}
