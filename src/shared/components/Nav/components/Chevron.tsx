import { BiChevronDown, BiChevronUp } from 'react-icons/bi'
import { MenuItem, SubmenuState } from '../Nav.types'

type ChevronProps = {
    item: MenuItem
    submenu?: SubmenuState
}

/**
 * The arrow a menu item shows while its submenu can open, pointing the way it will go.
 *
 * @param props - the item, and the submenu state that says whether it is open.
 * @example
 * <Chevron item={item} submenu={submenu} />
 */
export const Chevron = ({ item, submenu }: ChevronProps) =>
    item.submenu &&
    (submenu?.parentLabel === item.label ? (
        <BiChevronUp className="chevron" />
    ) : (
        <BiChevronDown className="chevron" />
    ))
