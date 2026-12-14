import { Region } from './Region'
import type { HeaderProps } from './Region.types'

/**
 * A page header.
 *
 * @param props - what the element is given.
 * @example
 * <Header />
 */
export const Header = ({ ...rest }: HeaderProps) => <Region variant="header" {...rest} />
