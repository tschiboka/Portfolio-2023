import { useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { LoadingIndicator, Section, Heading } from '@common-ux'
import { Paths } from '@common-utils'
import { Screen } from '@shared-components/Screen/Screen'
import { EmailVerificationQueries } from './EmailVerification.queries'
import './EmailVerification.styles.scss'

type EmailVerificationProps = {
    path: string
}

export const EmailVerification = ({ path }: EmailVerificationProps) => {
    const { verificationToken = '' } = useParams()
    const firedToken = useRef('')

    const navigate = useNavigate()
    const { message, isPending, isSuccess, mutate } = EmailVerificationQueries.Verify.usePost()

    useEffect(() => {
        if (firedToken.current === verificationToken) return
        firedToken.current = verificationToken
        mutate({ token: verificationToken })
    }, [mutate, verificationToken])

    useEffect(() => {
        if (isSuccess) void navigate(Paths.Client.App.Login)
    }, [isSuccess, navigate])

    return (
        <Screen className="EmailVerification" title="tschiboka | Email Verification" path={path}>
            <LoadingIndicator show={isPending} />
            <Section>
                <Heading as="h1" align="center">
                    Verifying your email address
                </Heading>
                {message && (
                    <Heading as="h2" align="center" tone={isSuccess ? 'success' : 'error'}>
                        {message}
                    </Heading>
                )}
            </Section>
        </Screen>
    )
}
