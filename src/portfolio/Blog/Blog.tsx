import { useState } from 'react'
import { BsSliders2 } from 'react-icons/bs'
import { hasLength } from '@common-utils'
import { Heading, Paragraph, Stack, Section, Main } from '@common-ux'
import { LikeQueries, VisitQueries } from '@shared-queries'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { Screen } from '@shared-components/Screen/Screen'
import { BlogCard } from './components/BlogCard'
import { BlogFilter } from './components/BlogFilter'
import { BlogUtils } from './Blog.utils'
import { BlogSortBy } from './Blog.types'
import './Blog.scss'

type BlogProps = {
    pageName: string
    path: string
}

/**
 * The blog index: every published article, filtered by badge and ordered as the reader asks.
 *
 * @param props - the page's name and path, which the screen shell takes.
 * @example
 * <Blog pageName="Blog" path="/blog" />
 */
export const Blog = ({ pageName, path }: BlogProps) => {
    const [selectedLanguages, setSelectedLanguages] = useState<Set<string>>(new Set())
    const [sortedBy, setSortedBy] = useState<BlogSortBy>('mostRelevant')

    const { data: visitsData } = VisitQueries.Summary.useGet()
    const { data: likesData } = LikeQueries.Summary.useGet()
    const visits = visitsData?.visits ?? null
    const likes = likesData?.likes ?? null

    const newArticle = BlogUtils.getNewestArticle()
    const publishedBlogArticles = BlogUtils.getPublishedBlogArticles()
    const filteredArticles = BlogUtils.getFilteredArticles(selectedLanguages)
    const blogArticlesSorted = BlogUtils.getSortedArticlesBy(
        filteredArticles,
        sortedBy,
        likes,
        visits,
    )

    const comingSoonArticles = BlogUtils.getComingSoonArticles(visits, likes).map(
        ({ article, visits: v, likes: l }) => (
            <BlogCard
                key={article.title}
                blogArticle={article}
                visits={v}
                readingTime={article?.readingTime}
                codeTime={article?.codeTime}
                likes={l}
                path={article.to}
                upcoming={article.upcoming}
                newest={false}
            />
        ),
    )

    const handleToggle = (language: string) =>
        setSelectedLanguages((prev) => {
            const next = new Set(prev)
            if (next.has(language)) next.delete(language)
            else next.add(language)
            return next
        })

    const handleClearFilters = () => {
        setSelectedLanguages(new Set())
        setSortedBy('mostRelevant')
    }

    return (
        <Screen
            title="tschiboka | Blog"
            path={path}
            variant="portfolio"
            pageName={pageName}
            sideMenu={<PageSideMenu />}
        >
            <Main>
                <Heading as="h1" className="Blog__title">
                    Blog
                </Heading>
                <Paragraph>
                    This blog is a way of documenting things I've learned, problems I've solved, and
                    ideas I've explored throughout my work and personal projects. A large part of
                    learning software engineering comes from people openly sharing their knowledge,
                    so I try to contribute back whenever I come across something that might help
                    others. The articles mainly focus on frontend engineering, TypeScript, React,
                    testing, architecture, and project walkthroughs.
                </Paragraph>
                <Section
                    title={`Filter and Sort Articles | ${filteredArticles.length} of ${publishedBlogArticles.length}`}
                    expandable
                    defaultOpen={false}
                    icon={<BsSliders2 />}
                >
                    <BlogFilter
                        selectedLanguages={selectedLanguages}
                        sortedBy={sortedBy}
                        onSortBy={(sortBy) => setSortedBy(sortBy)}
                        onToggle={handleToggle}
                        onClear={handleClearFilters}
                        totalCount={publishedBlogArticles.length}
                        filteredCount={filteredArticles.length}
                    />
                </Section>
                <Stack className="BlogList" align="center">
                    {blogArticlesSorted.map((article) => (
                        <BlogCard
                            key={article.title}
                            blogArticle={article}
                            visits={visits ? visits[article.to] : 0}
                            readingTime={article?.readingTime}
                            codeTime={article?.codeTime}
                            likes={likes ? likes[article.to] : 0}
                            path={article.to}
                            newest={article.to === newArticle.to}
                        />
                    ))}
                </Stack>
                {hasLength(comingSoonArticles) && (
                    <>
                        <hr className="BlogList__hr" />
                        <Heading as="h3" size="lg" className="BlogList__header">
                            Coming Soon...
                        </Heading>
                        <Stack className="BlogList" align="center">
                            {comingSoonArticles}
                        </Stack>
                    </>
                )}
            </Main>
        </Screen>
    )
}
