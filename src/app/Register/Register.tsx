import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { BaseSyntheticEvent, useState } from 'react'
import { Screen } from '@shared-components/Screen/Screen'
import { ClientMessage, isTruthy, Paths, Query } from '@common-utils'
import { Form, Heading, LoadingIndicator, Main, Paragraph, Spacer } from '@common-ux'
import { RegisterSchema } from './Register.schema'
import { RegisterQueries } from './Register.queries'
import type { RegistrationFormData } from './Register.types'
import './Register.scss'

type RegisterProps = {
    path: string
    pageName: string
}

/**
 * The registration screen: the form, its reveals, and the token it reads from the link.
 *
 * @param props - the page's path and name, which the screen shell takes.
 * @example
 * <Register path="/register" pageName="Register" />
 */
export const Register = ({ path, pageName }: RegisterProps) => {
    const navigate = useNavigate()

    const [revealPassword, setRevealPassword] = useState(false)
    const [registrationErrorMessage, setRegistrationErrorMessage] = useState('')
    const [successfulRegistration, setSuccessfulRegistration] = useState('')

    const { control, handleSubmit } = useForm({
        defaultValues: {
            fullName: '',
            userName: '',
            email: '',
            password: '',
            passwordConfirmation: '',
        },
        resolver: RegisterSchema.resolver,
    })

    const registerRequest = RegisterQueries.usePost({
        onSuccess: (response) => {
            setRegistrationErrorMessage('')
            setSuccessfulRegistration(response.message)
        },
        onError: (error) =>
            setRegistrationErrorMessage(
                Query.getErrorMessage(error, ClientMessage.Failure.Create('account')),
            ),
    })

    const submitHandler = (data: RegistrationFormData, event?: BaseSyntheticEvent) => {
        event?.preventDefault()
        const { fullName, userName, email, password } = data
        registerRequest.mutate({ fullName, userName, email, password })
    }

    const isLoading = registerRequest.isPending

    return (
        <Screen
            className="Register"
            title="tschiboka | Register"
            path={path}
            variant="portfolio"
            pageName={pageName}
        >
            <Main>
                <div>
                    <Heading as="h1" align="center">
                        Register
                    </Heading>
                    <Heading as="h2" align="center">
                        Tschiboka Personal App
                    </Heading>
                </div>
                <Spacer size="24" />
                <Form onSubmit={handleSubmit(submitHandler)} ariaLabel="Register form">
                    <Form.Fieldset>
                        <Form.Label for="fullName">Full name</Form.Label>
                        <Form.Input
                            name="fullName"
                            control={control}
                            type="text"
                            autoComplete="name"
                        />
                    </Form.Fieldset>
                    <Form.Fieldset>
                        <Form.Label for="userName">User name</Form.Label>
                        <Form.Input
                            name="userName"
                            control={control}
                            type="text"
                            autoComplete="nickname"
                        />
                    </Form.Fieldset>
                    <Form.Fieldset>
                        <Form.Label for="email">Email</Form.Label>
                        <Form.Input
                            name="email"
                            control={control}
                            type="text"
                            autoComplete="email"
                        />
                    </Form.Fieldset>
                    <Form.Fieldset>
                        <Form.Label for="password">Password</Form.Label>
                        <Form.Input
                            name="password"
                            control={control}
                            type="password"
                            autoComplete="new-password"
                            addRevealPasswordIcon={true}
                            revealPassword={revealPassword}
                            setRevealPassword={setRevealPassword}
                        />
                    </Form.Fieldset>
                    <Form.Fieldset>
                        <Form.Label for="passwordConfirmation">Confirm</Form.Label>
                        <Form.Input
                            name="passwordConfirmation"
                            control={control}
                            type="password"
                            autoComplete="new-password"
                            addRevealPasswordIcon={true}
                            revealPassword={revealPassword}
                            setRevealPassword={setRevealPassword}
                        />
                    </Form.Fieldset>
                    <LoadingIndicator show={isLoading} />
                    {registrationErrorMessage && (
                        <Paragraph className="submit-error-message">
                            {registrationErrorMessage}
                        </Paragraph>
                    )}
                    {successfulRegistration && (
                        <Paragraph className="submit-success-message">
                            {successfulRegistration}
                        </Paragraph>
                    )}
                    <Form.ButtonGroup>
                        <Form.Button
                            variant="secondary"
                            onClick={() => navigate(Paths.Client.App.Login)}
                        >
                            Login
                        </Form.Button>
                        <Form.Button type="submit" disabled={isTruthy(successfulRegistration)}>
                            Register
                        </Form.Button>
                    </Form.ButtonGroup>
                </Form>
            </Main>
        </Screen>
    )
}
