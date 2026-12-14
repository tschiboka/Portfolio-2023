/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { Link, List } from '@common-ux'
import { MenuItem } from '../../Nav.types'
import { NavUtils } from '../../Nav.utils'

type MenuAccordionProps = {
    items?: MenuItem[]
    pageName: string
}

/**
 * The links a second-level menu shows when its parent is open.
 *
 * @param props - the items to list, and the page that decides which one is current.
 * @example
 * <MenuAccordion items={items} pageName="Home" />
 */
export const MenuAccordion = ({ items, pageName }: MenuAccordionProps) =>
    items && (
        <List
            className="MenuAccordion"
            items={items.map((item) => ({
                key: item.label,
                content: (
                    <Link to={item?.path || ''}>
                        <span className={NavUtils.isActive(item.label, pageName)}>
                            {item.label}
                        </span>
                    </Link>
                ),
            }))}
        />
    )
