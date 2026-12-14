import { Typography } from './Typography'
import type { BlockQuoteProps } from './Typography.types'

/**
 * Quoted text, set apart from the prose around it.
 *
 * @param props - what the element is given.
 * @example
 * <BlockQuote />
 */
export const BlockQuote = ({ size = 'md', weight = 'regular', ...rest }: BlockQuoteProps) => (
    <Typography as="blockquote" size={size} weight={weight} {...rest} />
)
