/* eslint-disable standards/matching-spec -- TODO [0013] check the convention */
import { Resend } from 'resend'
import { Server } from '@common-utils'
import { UsersConstants } from './Users.constants'
import { MailConstants } from '../Mail'

export const UsersUtils = {
    /**
     * The site a confirmation link points at, by environment.
     *
     * @returns the app's base URL.
     */
    buildAppUrl: (): string =>
        process.env.NODE_ENV === 'development' ? 'http://localhost:5173' : 'https://tschiboka.com',
    /**
     * Registration-email HTML prompting the user to confirm their account.
     *
     * @param token - the registration token the link carries.
     * @returns the email's HTML.
     */
    buildConfirmationEmail: (token: string): string => `
    <h1>Confirm Registration</h1>
    <p>Please confirm your registration on Tschiboka App by clicking on the link below:</p>
    <p><a href="${UsersUtils.buildAppUrl()}/#/api/email-verification/${token}">
        <strong>Verify registration</strong>
    </a></p>`,
    /**
     * Sends the registration confirmation email.
     *
     * @param to - the address the confirmation goes to.
     * @param token - the registration token the link carries.
     * @throws when the mail service refuses the send.
     */
    sendConfirmationEmail: async (to: string, token: string): Promise<void> => {
        const resend = new Resend(process.env.RESEND_API_KEY)
        const { error } = await resend.emails.send({
            from: process.env.RESEND_FROM ?? MailConstants.from,
            to: [to],
            replyTo: process.env.OWNER_EMAIL ?? MailConstants.ownerAddress,
            subject: UsersConstants.mail.subject,
            html: UsersUtils.buildConfirmationEmail(token),
        })
        if (error)
            throw Server.ApiResponder.internalServerError('Could not send verification email')
    },
}
