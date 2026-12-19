/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { useEffect, useState } from 'react'
import { ClockFaceCanvas } from './components'
import { ClockUtils } from './Clock.utils'
import type { Nullable } from '@common-utils'
import type { ClockData } from './Clock.types'
import './Clock.scss'

/**
 * The clock screen: a canvas face redrawn as the hands move.
 *
 * @example
 * <Clock />
 */
export const Clock = () => {
    const [clock, setClock] = useState<Nullable<ClockData>>(null)

    useEffect(() => void ClockUtils.startLoop({ setClock }), [])

    return (
        <div className="ClockWidget">
            <div className="ClockContainer">
                <div className="ClockFace">{clock && <ClockFaceCanvas clock={clock} />}</div>
            </div>
        </div>
    )
}
