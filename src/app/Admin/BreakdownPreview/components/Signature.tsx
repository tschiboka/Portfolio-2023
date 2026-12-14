import faceImg from '@portfolio/assets/home/headshot_placeholder_grayscale.png'
import { FaFacebookF } from 'react-icons/fa'
import { TbBrandGithubFilled } from 'react-icons/tb'
import { TfiLinkedin } from 'react-icons/tfi'
import { FiGlobe, FiPhone } from 'react-icons/fi'
import { MdEmail } from 'react-icons/md'
import { Link } from '@common-ux'
import { DateTime } from '@common-utils'
import { BreakdownPreviewStyles } from '../BreakdownPreview.styles'

type SignatureProps = {
    /** Timestamp rendered in the signature; defaults to now (inject for determinism). */
    sentAt?: Date
}

/**
 * The email's sign-off: who sent it, how to reach them, and when it went.
 *
 * @param props - `sentAt`, the timestamp to stamp; defaults to now.
 * @example
 * <Signature sentAt={new Date()} />
 */
export const Signature = ({ sentAt = new Date() }: SignatureProps) => (
    <div style={BreakdownPreviewStyles.signature.container}>
        <style>{`
            @media (max-width: 600px) {
                .bp-signature-row { flex-direction: column !important; align-items: flex-start !important; }
                .bp-signature-links { flex-direction: column !important; align-items: flex-start !important; gap: 6px !important; }
            }
        `}</style>
        {/* Top row: avatar column + info column */}
        <div style={BreakdownPreviewStyles.signature.row} className="bp-signature-row">
            <div style={BreakdownPreviewStyles.signature.avatarCol}>
                <img
                    src={faceImg}
                    alt="Tivadar Debnar"
                    width={56}
                    height={56}
                    style={BreakdownPreviewStyles.signature.avatar}
                />
                <div style={BreakdownPreviewStyles.signature.avatarSpacer} />
            </div>
            <div style={BreakdownPreviewStyles.signature.info}>
                <div style={BreakdownPreviewStyles.signature.nameBlock}>
                    <div style={BreakdownPreviewStyles.signature.name}>Tivadar Debnar</div>
                    <div style={BreakdownPreviewStyles.signature.small}>
                        Frontend Developer{' '}
                        <span style={BreakdownPreviewStyles.signature.degree}>(BSc)</span>
                    </div>
                    <div
                        style={{
                            ...BreakdownPreviewStyles.signature.small,
                            ...BreakdownPreviewStyles.signature.stamp,
                        }}
                    >
                        London, UK &mdash; {DateTime.Format.to('DisplayDateTime', sentAt)}
                    </div>
                </div>
                <div style={BreakdownPreviewStyles.signature.linksBlock}>
                    <div
                        style={BreakdownPreviewStyles.signature.links}
                        className="bp-signature-links"
                    >
                        <span style={BreakdownPreviewStyles.signature.linkItem}>
                            <FiGlobe size={12} style={BreakdownPreviewStyles.signature.linkIcon} />
                            <Link
                                href="https://tschiboka.com"
                                style={BreakdownPreviewStyles.signature.linkUnderline}
                            >
                                tschiboka.com
                            </Link>
                        </span>
                        <span style={BreakdownPreviewStyles.signature.linkItem}>
                            <FiPhone size={12} style={BreakdownPreviewStyles.signature.linkIcon} />
                            <Link
                                href="tel:+447474999334"
                                style={BreakdownPreviewStyles.signature.linkUnderline}
                            >
                                +44 7474 999 334
                            </Link>
                        </span>
                        <span style={BreakdownPreviewStyles.signature.linkItem}>
                            <MdEmail size={12} style={BreakdownPreviewStyles.signature.linkIcon} />
                            <Link
                                href="mailto:tibi.aki.tivadar@gmail.com"
                                style={BreakdownPreviewStyles.signature.linkUnderline}
                            >
                                tibi.aki.tivadar@gmail.com
                            </Link>
                        </span>
                        <div style={BreakdownPreviewStyles.signature.linksGap} />
                        <div style={BreakdownPreviewStyles.signature.socials}>
                            <Link
                                href="https://github.com/tschiboka"
                                style={BreakdownPreviewStyles.signature.link}
                            >
                                <TbBrandGithubFilled size={12} style={{ display: 'block' }} />
                            </Link>
                            <Link
                                href="https://www.linkedin.com/in/tivadar-debnar/"
                                style={BreakdownPreviewStyles.signature.link}
                            >
                                <TfiLinkedin size={12} style={{ display: 'block' }} />
                            </Link>
                            <Link
                                href="https://www.facebook.com/tschiboka/"
                                style={BreakdownPreviewStyles.signature.link}
                            >
                                <FaFacebookF size={12} style={{ display: 'block' }} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div style={BreakdownPreviewStyles.signature.disclaimer}>
            This is an automated email sent from a no-reply address. If you received this in error,
            please ignore this message. No action is required on your part.
        </div>
    </div>
)
