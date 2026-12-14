import { Typography } from './Typography'
import type { CaptionProps } from './Typography.types'

/**
 * The small print under a figure or a table.
 *
 * @param props - what the element is given.
 * @example
 * <Caption />
 */
export const Caption = ({ weight = 'regular', as = 'span', ...rest }: CaptionProps) => (
    <Typography as={as} size="xs" tone="muted" weight={weight} {...rest} />
)
