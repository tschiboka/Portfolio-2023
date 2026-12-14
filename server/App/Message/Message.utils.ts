/* eslint-disable standards/matching-spec -- TODO [0013] check the convention */
import { Resend } from 'resend'
import { ApiMessage } from '@common-utils'
import { MessageConstants } from './Message.constants'
import { MailConstants } from '../Mail'
import type { PostMessageRequest } from '@common-types'

export const MessageUtils = {
    /**
     * Builds the owner-notification email HTML for a contact message.
     *
     * @param input - the message's own fields.
     * @returns the email's HTML.
     */
    buildNotificationEmail: (
        input: Pick<PostMessageRequest, 'name' | 'email' | 'phone' | 'message'>,
    ): string => {
        const { name, email, phone, message } = input
        return `
        <h1>You have a new message!</h1>
        <p>
            From: ${name}
            <br />
            Email: ${email}
            <br />
            Phone: ${phone || 'N/A'}
            <br />
        </p>
        <h2>Message</h2>
        <p>${message}</p>

        <a href="tschiboka.com">tschiboka.com</a>`
    },
    /**
     * Sends a notification email to the site owner via Resend (best-effort, non-fatal on failure).
     *
     * @param input - the message's own fields.
     */
    sendNotificationEmail: async (
        input: Pick<PostMessageRequest, 'name' | 'email' | 'phone' | 'message'>,
    ): Promise<void> => {
        const { email } = input
        const resendApiKey = process.env.RESEND_API_KEY

        try {
            const resend = new Resend(resendApiKey)
            const { error } = await resend.emails.send({
                from: process.env.RESEND_FROM ?? MailConstants.from,
                to: [process.env.OWNER_EMAIL ?? MailConstants.ownerAddress],
                replyTo: email,
                subject: MessageConstants.mail.subject,
                html: MessageUtils.buildNotificationEmail(input),
            })
            if (error)
                // TODO: [0010] - surface a mailbox/notification for failed notification emails.
                console.error(ApiMessage.failed('send notification email'), error)
        } catch (err) {
            console.error(ApiMessage.failed('send notification email'), err)
        }
    },
}
