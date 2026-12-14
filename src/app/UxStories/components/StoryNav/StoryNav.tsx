/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { useLocation } from 'react-router-dom'
import { BiChevronLeft, BiChevronRight, BiChevronsLeft } from 'react-icons/bi'
import { Link } from '@common-ux'
import { stories, STORIES_INDEX_PATH } from '../../UxStories.data'
import './StoryNav.styles.css'

/**
 * The menu that moves from one story to the next.
 *
 * @example
 * <StoryNav />
 */
export const StoryNav = () => {
    const { pathname } = useLocation()
    const currentIndex = stories.findIndex((s) => s.path === pathname)
    const prev = currentIndex > 0 ? stories[currentIndex - 1] : null
    const next = currentIndex < stories.length - 1 ? stories[currentIndex + 1] : null
    const isIndex = pathname === STORIES_INDEX_PATH

    if (isIndex) return null

    return (
        <nav className="StoryNav" aria-label="Story navigation">
            <Link to={STORIES_INDEX_PATH} className="StoryNav__back">
                <BiChevronsLeft /> All Stories
            </Link>
            <div className="StoryNav__pager">
                {prev ? (
                    <Link to={prev.path} className="StoryNav__link" title={prev.label}>
                        <BiChevronLeft /> {prev.label}
                    </Link>
                ) : (
                    <span />
                )}
                {next ? (
                    <Link to={next.path} className="StoryNav__link" title={next.label}>
                        {next.label} <BiChevronRight />
                    </Link>
                ) : (
                    <span />
                )}
            </div>
        </nav>
    )
}
