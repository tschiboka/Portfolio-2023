import { Region } from './Region'
import type { SidebarProps } from './Region.types'

/**
 * A sidebar region, standing beside the main content.
 *
 * @param props - what the element is given.
 * @example
 * <Sidebar />
 */
export const Sidebar = ({ ...rest }: SidebarProps) => <Region variant="sidebar" {...rest} />
