import { Typography } from './Typography'
import type { TextProps } from './Typography.types'

/**
 * Inline text, styled by the type scale.
 *
 * @param props - what the element is given.
 * @example
 * <Text />
 */
export const Text = ({ ...rest }: TextProps) => <Typography as="span" {...rest} />
