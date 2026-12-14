/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import thumbsupImg from '@portfolio/assets/messages/thumbs_up.png'
import { Paths } from '@common-utils'
import { Heading, Link, Paragraph } from '@common-ux'
import './MessageAcknowledgement.scss'

/**
 * The note a sent message is answered with.
 *
 * @example
 * <MessageAcknowledgement />
 */
export const MessageAcknowledgement = () => (
    <div className="MessageAcknowledgement">
        <img src={thumbsupImg} alt="Thumbs Up" />
        <Heading as="h1">Thank You for Your Message!</Heading>
        <Paragraph>
            I truly appreciate you taking the time to get in touch, I'm excited to hear about your
            inquiry. Rest assured that I'll get back to you as soon as possible. In the meantime,
            feel free to explore more about me and my work on my website.
            <br />
            <br />
            If you have any urgent matters, don't hesitate to contact me through the provided email
            or phone number. I look forward to connecting with you and discussing how I can be of
            assistance.
            <br />
            Best regards, Tivadar.
        </Paragraph>
        <Link to={Paths.Client.Portfolio.Home}>Back to Home</Link>
    </div>
)
