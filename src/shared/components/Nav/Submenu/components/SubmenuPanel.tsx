/* eslint-disable standards/matching-spec -- TODO [0011] covered by its owning folder's spec, not yet written */
import { useEffect, useState } from 'react'
import { Submenu } from '../Submenu'
import { SubmenuUtils } from '../Submenu.utils'
import { Coordinates, SubmenuState } from '../../Nav.types'

type SubmenuPanelProps = {
    submenu?: SubmenuState
    submenuStack: SubmenuState[]
    setSubmenuStack: (submenu: SubmenuState[]) => void
    pageName: string
}

/**
 * The panel the open submenu is drawn into, positioned under the parent that opened it.
 *
 * @param props - the open submenu, the stack it belongs to, and the page it sits on.
 * @example
 * <SubmenuPanel submenu={submenu} submenuStack={stack} setSubmenuStack={setStack} pageName="Home" />
 */
export const SubmenuPanel = ({
    submenu,
    submenuStack,
    setSubmenuStack,
    pageName,
}: SubmenuPanelProps) => {
    const [, setCoords] = useState<Coordinates>(() =>
        SubmenuUtils.findParentMenuCoords(submenu?.parentLabel),
    )

    useEffect(() => {
        const updateCoords = () =>
            setCoords(SubmenuUtils.findParentMenuCoords(submenu?.parentLabel))
        window.addEventListener('resize', updateCoords)
        return () => window.removeEventListener('resize', updateCoords)
    }, [submenu?.parentLabel])

    return (
        <Submenu
            submenu={submenu}
            submenuStack={submenuStack}
            setSubmenuStack={setSubmenuStack}
            pageName={pageName}
        />
    )
}
