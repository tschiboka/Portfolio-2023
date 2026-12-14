import { Typography } from './Typography'
import type { CodeTextProps } from './Typography.types'

/**
 * A fragment of code inside a sentence.
 *
 * @param props - what the element is given.
 * @example
 * <CodeText />
 */
export const CodeText = ({ size = 'sm', ...rest }: CodeTextProps) => (
    <Typography as="code" size={size} {...rest} />
)
