import { Region } from './Region'
import type { CardProps } from './Region.types'

/**
 * A card: content that belongs together, on its own surface.
 *
 * @param props - what the element is given.
 * @example
 * <Card />
 */
export const Card = ({ ...rest }: CardProps) => <Region variant="default" {...rest} />
