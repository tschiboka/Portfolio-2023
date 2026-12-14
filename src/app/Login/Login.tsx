import { useForm } from 'react-hook-form'
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Form, Heading, LoadingIndicator, Main, Section, Spacer } from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'
import { Session, SessionUtils } from '@shared-context'
import { ClientMessage, Paths, Query, isDefined } from '@common-utils'
import { LoginSchema } from './Login.schema'
import { LoginQueries } from './Login.queries'
import { LoginDefaults } from './Login.defaults'
import type { Nullable, Optional } from '@common-utils'
import type { LoginFormData } from './Login.types'
import './Login.styles.scss'

type LoginProps = {
    path: string
    pageName: string
}

/**
 * The login screen: the form, and the redirect it makes once the session is adopted.
 *
 * @param props - the page's path and name, which the screen shell takes.
 * @example
 * <Login path="/login" pageName="Login" />
 */
export const Login = ({ path, pageName }: LoginProps) => {
    const { setSession } = Session.useContext()
    const navigate = useNavigate()
    const location = useLocation()
    const [searchParams] = useSearchParams()

    const destination = SessionUtils.readReturnTo(searchParams) ?? Paths.Client.App.Home

    const [revealPassword, setRevealPassword] = useState(false)
    const [loginErrorMessage, setLoginErrorMessage] = useState<Nullable<string>>(null)
    const { control, handleSubmit } = useForm({
        defaultValues: LoginDefaults,
        resolver: LoginSchema.resolver,
    })

    const { data: settingsData, isLoading: settingIsLoading } = LoginQueries.Settings.useGet()

    const loginRequest = LoginQueries.usePost({
        onSuccess: (response) => {
            setLoginErrorMessage(null)
            const { token, user, settings } = response
            setSession({ token, user, settings })
            void navigate(destination)
        },
        onError: (error) =>
            setLoginErrorMessage(Query.getErrorMessage(error, ClientMessage.Failure.Login())),
    })

    const submitHandler = (data: LoginFormData) => loginRequest.mutate(data)

    const enableRegistration = settingsData?.settings?.enableUserRegistration
    const isLoading = settingIsLoading || loginRequest.isPending

    const expiredMessage: Optional<string> = SessionUtils.hasExpiredReason(location.state)
        ? ClientMessage.Network.SessionExpired()
        : undefined
    const errorMessageText = isDefined(loginErrorMessage) ? loginErrorMessage : expiredMessage

    return (
        <Screen
            className="Login"
            title="tschiboka | Login"
            path={path}
            variant="portfolio"
            pageName={pageName}
        >
            <Main>
                <Section>
                    <Heading as="h1" align="center">
                        Login
                    </Heading>
                    <Heading align="center">Tschiboka Personal App</Heading>
                    <Spacer size="24" />
                    <Form onSubmit={handleSubmit(submitHandler)} ariaLabel="Login form">
                        <Form.Fieldset>
                            <Form.Label for="email">Email</Form.Label>
                            <Form.Input
                                name="email"
                                control={control}
                                type="email"
                                autoComplete="email"
                            />
                        </Form.Fieldset>
                        <Form.Fieldset>
                            <Form.Label for="password">Password</Form.Label>
                            <Form.Input
                                name="password"
                                control={control}
                                type="password"
                                addRevealPasswordIcon
                                revealPassword={revealPassword}
                                setRevealPassword={setRevealPassword}
                            />
                        </Form.Fieldset>
                        <LoadingIndicator show={isLoading} />
                        <Form.SubmitErrorMessage text={errorMessageText} />
                        <Form.ButtonGroup>
                            {enableRegistration && (
                                <Form.Button
                                    variant="secondary"
                                    onClick={() => navigate(Paths.Client.App.Register)}
                                >
                                    Register
                                </Form.Button>
                            )}
                            <Form.Button type="submit">Login</Form.Button>
                        </Form.ButtonGroup>
                    </Form>
                </Section>
            </Main>
        </Screen>
    )
}
