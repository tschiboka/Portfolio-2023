/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import headshot from '@portfolio/assets/home/headshot_placeholder.png'
import { useNavigate } from 'react-router-dom'
import { Paths } from '@common-utils'
import { AppHooks } from '@shared-context'
import { Heading } from '@common-ux'
import './Welcome.scss'

/**
 * The welcome the home page opens with.
 *
 * @example
 * <Welcome />
 */
export const Welcome = () => {
    const navigate = useNavigate()
    const { subMenuVisible } = AppHooks.useContext()

    return (
        <div className={'Welcome' + (!subMenuVisible ? ' extended' : '')}>
            <div className="headshot-wrapper">
                <img
                    className="headshot"
                    src={headshot}
                    alt="Headshot Image"
                    onClick={() => navigate(Paths.Client.App.Login)}
                />
            </div>
            <Heading as="h1">
                <strong>Tivadar Debnar</strong>
                <span>|</span>
                <span>Web Developer</span>
            </Heading>
        </div>
    )
}
