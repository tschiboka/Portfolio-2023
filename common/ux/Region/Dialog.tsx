import { Region } from './Region'
import type { DialogProps } from './Region.types'

/**
 * A dialog region, for content that has to be answered.
 *
 * @param props - what the element is given.
 * @example
 * <Dialog />
 */
export const Dialog = ({ ...rest }: DialogProps) => <Region variant="dialog" {...rest} />
