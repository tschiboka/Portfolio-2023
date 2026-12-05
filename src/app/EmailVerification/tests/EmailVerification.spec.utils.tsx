import { Fragment, useContext } from 'react'
import { Route, Routes, UNSAFE_NavigationContext } from 'react-router-dom'
import { AppRoutes } from '@app'
import { Paths } from '@common-utils'
import { Button } from '@common-ux'

const switchLabel = 'Switch token'

/**
 * The screen plus a control that re-addresses it through the router's own navigator.
 *
 * `useNavigate` is mocked in `setupTests`, so a link would report a navigation without moving.
 * The screen reads its token from `useParams`, and only a real push changes it without remounting
 * the component the guard lives in.
 */
const TokenSwitch = ({ token }: { token: string }) => {
    const { navigator } = useContext(UNSAFE_NavigationContext)

    return (
        <Fragment>
            <Button
                onClick={() => navigator.push(`${Paths.Client.App.EmailVerification}/${token}`)}
            >
                {switchLabel}
            </Button>
            <Routes>
                <Route
                    path={AppRoutes.EmailVerification.path}
                    element={AppRoutes.EmailVerification.element}
                />
            </Routes>
        </Fragment>
    )
}

export const EmailVerificationTestUtils = {
    switchLabel,
    tokenSwitch: (token: string) => <TokenSwitch token={token} />,
}
