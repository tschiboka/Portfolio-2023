/* eslint-disable standards/matching-spec -- TODO [0013] check the convention */
import { Resend } from 'resend'
import { ApiResponder } from '@common-utils'
import { UsersConstants } from './Users.constants'
import { MailConstants } from '../Mail'

const appUrl = (): string =>
    process.env.NODE_ENV === 'development' ? 'http://localhost:5173' : 'https://tschiboka.com'

/** Registration-email HTML prompting the user to confirm their account. */
const confirmationEmail = (token: string): string => `
    <h1>Confirm Registration</h1>
    <p>Please confirm your registration on Tschiboka App by clicking on the link below:</p>
    <p><a href="${appUrl()}/#/api/email-verification/${token}">
        <strong>Verify registration</strong>
    </a></p>`

/** Sends the registration confirmation email to `to`. */
const sendConfirmationEmail = async (to: string, token: string): Promise<void> => {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { error } = await resend.emails.send({
        from: process.env.RESEND_FROM ?? MailConstants.from,
        to: [to],
        replyTo: process.env.OWNER_EMAIL ?? MailConstants.ownerAddress,
        subject: UsersConstants.mail.subject,
        html: confirmationEmail(token),
    })
    if (error) throw ApiResponder.internalServerError('Could not send verification email')
}

export const UsersUtils = { sendConfirmationEmail }
