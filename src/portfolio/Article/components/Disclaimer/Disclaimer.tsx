/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import faceImg from '@portfolio/assets/home/headshot_placeholder.png'
import { Paths } from '@common-utils'
import { Button, Link, Paragraph, Section } from '@common-ux'
import './Disclaimer.scss'

/**
 * The note that closes an article: an invitation to correct it, and the way to the contact page.
 *
 * @example
 * <Disclaimer />
 */
export const Disclaimer = () => (
    <Section className="Disclaimer">
        <img src={faceImg} alt="Profile Photo" />
        <Paragraph>
            I welcome constructive suggestions. If you spot any errors or have ideas to improve this
            content, I'd love to hear from you. Feel free to reach out!
            <br />
            Thank you, and happy coding!
        </Paragraph>
        <Button as={Link} to={Paths.Client.Portfolio.Contact} className="contact-link">
            Contact Tivadar
        </Button>
    </Section>
)
