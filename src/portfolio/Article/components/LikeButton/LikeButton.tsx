/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { AiFillHeart } from 'react-icons/ai'
import { LikeQueries } from '@shared-queries'
import { Paragraph } from '@common-ux'
import './LikeButton.scss'

type LikeButtonProps = {
    path: string
    likes: number
    articleLiked: boolean
    setArticleLiked: (liked: boolean) => void
}

/**
 * The like control under an article: the count it holds, and the one call that raises it.
 *
 * @param props - the article's path, its likes, and whether this reader has liked it.
 * @example
 * <LikeButton path={path} likes={12} articleLiked={false} setArticleLiked={setLiked} />
 */
export const LikeButton = ({ path, likes, articleLiked, setArticleLiked }: LikeButtonProps) => {
    const { mutate: doPostLike } = LikeQueries.usePost()

    return (
        <div className="LikeButton">
            <hr />
            <Paragraph>Like What You Read? Show Me Your Support!</Paragraph>
            <div
                className="LikeButton__button-wrapper"
                onClick={(event) => {
                    event.preventDefault()
                    event.stopPropagation()
                    if (!articleLiked)
                        doPostLike({ path }, { onSuccess: () => setArticleLiked(true) })
                    return false
                }}
            >
                <AiFillHeart className={'LikeButton__icon ' + (articleLiked ? 'disabled' : '')} />
                <span>{(!articleLiked ? likes : likes + 1) || '-'}</span>
            </div>
        </div>
    )
}
