/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { ReactNode } from 'react'
import { TbCertificate, TbZoomOutFilled } from 'react-icons/tb'
import { AppHooks } from '@shared-context'
import { ZoomedImage } from '@shared-components/ZoomedImage'
import type { Achievement } from './Achievements.data'
import './AchievementListItem.scss'

type AchievementListItemProps = {
    achievement: Achievement
}

/**
 * One achievement, its certificate opening in the overlay where it has one.
 *
 * @param props - the achievement to show.
 * @example
 * <AchievementListItem achievement={achievement} />
 */
export const AchievementListItem = ({ achievement }: AchievementListItemProps) => {
    const { setOverlayVisible, setOverlayContent, setMainMenuVisible, setSubMenuVisible } =
        AppHooks.useContext()

    const displayZoomOverlay = (image?: string) => {
        if (!image) return

        const closeZoom = () => {
            setOverlayContent(null)
            setOverlayVisible(false)
            setMainMenuVisible(true)
            setSubMenuVisible(true)
        }

        setOverlayVisible(true)
        setMainMenuVisible(false)
        setSubMenuVisible(false)

        const content: ReactNode = (
            <ZoomedImage handleClick={closeZoom} handleEscKeyPress={closeZoom}>
                <img src={image} alt="Certificate" />
                <TbZoomOutFilled className="Figure__icon Figure__icon--close" />
            </ZoomedImage>
        )

        setOverlayContent(content)
    }
    return (
        <li
            className="AchievementListItem"
            onClick={() => displayZoomOverlay(achievement?.certificate_img)}
        >
            <img src={achievement.image} alt={achievement.image_alt} />
            <span>
                <span className="AchievementListItem__title">{achievement.title}, </span>
                {achievement.details?.map((detail) => (
                    <span key={detail} className="AchievementListItem__detail">
                        {detail},{' '}
                    </span>
                ))}
                <span className="AchievementListItem__year">{achievement.year}</span>
            </span>
            {achievement.certificate_img && (
                <>
                    <span className="AchievementListItem__view">
                        <TbCertificate className="AchievementListItem__view-icon" />
                    </span>
                    <span className="AchievementListItem__hover-text">View Certificate</span>
                </>
            )}
        </li>
    )
}
