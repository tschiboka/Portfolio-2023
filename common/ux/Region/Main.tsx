import { Region } from './Region'
import type { MainProps } from './Region.types'

/**
 * The main region of a page.
 *
 * @param props - what the element is given.
 * @example
 * <Main />
 */
export const Main = ({ ...rest }: MainProps) => <Region variant="main" {...rest} />
