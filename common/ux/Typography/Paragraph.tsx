import { Typography } from './Typography'
import type { ParagraphProps } from './Typography.types'

/**
 * A paragraph of body text.
 *
 * @param props - what the element is given.
 * @example
 * <Paragraph />
 */
export const Paragraph = ({ size = 'md', ...rest }: ParagraphProps) => (
    <Typography as="p" size={size} {...rest} />
)
