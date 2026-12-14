/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { ReactNode, useState } from 'react'
import { Screen } from '@shared-components/Screen/Screen'
import { Main } from '@common-ux/Region/Main'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { LikeQueries } from '@shared-queries'
import { LikeButton } from './components/LikeButton'
import { References } from './components/References'
import { blogArticles } from './Article.data'
import { getReferenceList } from './References.data'
import { Disclaimer } from './components/Disclaimer'
import { BlogTimeStamp } from '../Blog/components/BlogTimeStamp'
import { SuggestedArticles } from '../Blog/components/SuggestedArticles'
import './Articles.styles.scss'

type ArticleProps = {
    pageName: string
    path: string
    title: string
    children: ReactNode
    hasContentNavigator?: boolean
}

/**
 * The shell every article renders inside: its title, its menu, its timestamp, and the likes and
 * references beneath it.
 *
 * @param props - the page, the title, and the body it wraps.
 * @example
 * <Article pageName="Git Cheat Sheet" path={path} title="Git Cheat Sheet">
 *     <Paragraph>The commands worth keeping to hand.</Paragraph>
 * </Article>
 */
export const Article = ({
    pageName,
    path,
    title,
    children,
    hasContentNavigator = true,
}: ArticleProps) => {
    const article = blogArticles.find((article) => article.to === path)
    const [articleLiked, setArticleLiked] = useState(false)
    const references = getReferenceList(path)

    const { data: likesData } = LikeQueries.useGet(path)
    const likes = likesData?.likes ?? 0

    return (
        <Screen
            title={'tschiboka | ' + title}
            path={path}
            variant="portfolio"
            pageName={pageName}
            sideMenu={<PageSideMenu />}
            hasContentNavigator={hasContentNavigator}
        >
            <Main className="blog-component">
                <article>{children}</article>
                <LikeButton
                    path={path}
                    likes={likes}
                    articleLiked={articleLiked}
                    setArticleLiked={setArticleLiked}
                />
                <References references={references} />
                {article && article.created && (
                    <BlogTimeStamp created={article.created} updated={article.updated} />
                )}
                <Disclaimer />
                <SuggestedArticles articles={article?.suggestedArticles} />
            </Main>
        </Screen>
    )
}
