/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { DateTime, isEmpty } from '@common-utils'
import { blogArticles, BlogArticle } from '@portfolio/Article'
import { BlogSortBy } from './Blog.types'
import type { Nullable, Dictionary } from '@common-utils'

/**
 * Every article that carries a date.
 *
 * @returns the published articles, as they were declared.
 */
const getPublishedArticles = () => blogArticles.filter((article) => !!article.created)

/**
 * The published articles, newest first.
 *
 * @returns them in that order.
 */
const getSortedArticles = () => {
    const published = getPublishedArticles()
    return [...published].sort(
        (a, b) => DateTime.Format.ms(b.created) - DateTime.Format.ms(a.created),
    )
}

/**
 * The most recently published article.
 *
 * @returns it, where the blog has one.
 */
const getNewestArticle = () => getSortedArticles()[0]

/**
 * Every article that is not still to come.
 *
 * @returns the articles already readable.
 */
const getPublishedBlogArticles = () => blogArticles.filter((article) => !article.upcoming)

/**
 * The articles carrying any of the chosen badges.
 *
 * @param selectedLanguages - the badges to keep.
 * @returns the matching articles, or all of them where none is chosen.
 */
const getFilteredArticles = (selectedLanguages: Set<string>) => {
    const published = getPublishedBlogArticles()
    return isEmpty(selectedLanguages)
        ? published
        : published.filter((article) =>
              article.badges.some((badge) => selectedLanguages.has(badge)),
          )
}

/**
 * The articles still to come, each with the two counts that rank it.
 *
 * @param visits - each article's visits, where they are known.
 * @param likes - each article's likes, where they are known.
 * @returns the upcoming articles with both figures.
 */
const getComingSoonArticles = (
    visits: Nullable<Dictionary<number>>,
    likes: Nullable<Dictionary<number>>,
) =>
    blogArticles
        .filter((article) => article.upcoming)
        .map((article) => ({
            article,
            visits: visits ? visits[article.to] : 0,
            likes: likes ? likes[article.to] : 0,
        }))

/**
 * The articles in the order the reader asked for.
 *
 * @param articles - the articles to order.
 * @param sortedBy - which order that is.
 * @param likes - each article's likes, where the order needs them.
 * @param visits - each article's visits, where the order needs them.
 * @returns the ordered articles.
 */
const getSortedArticlesBy = (
    articles: BlogArticle[],
    sortedBy: BlogSortBy,
    likes: Nullable<Dictionary<number>>,
    visits: Nullable<Dictionary<number>>,
) =>
    [...articles].sort((a, b) => {
        switch (sortedBy) {
            case 'newest':
                return DateTime.Format.ms(b.created) - DateTime.Format.ms(a.created)
            case 'oldest':
                return DateTime.Format.ms(a.created) - DateTime.Format.ms(b.created)
            case 'mostRelevant':
                return 0
            case 'mostLiked':
                return (likes?.[b.to] ?? 0) - (likes?.[a.to] ?? 0)
            case 'mostVisited':
                return (visits?.[b.to] ?? 0) - (visits?.[a.to] ?? 0)
        }
    })

export const BlogUtils = {
    getNewestArticle,
    getPublishedBlogArticles,
    getFilteredArticles,
    getComingSoonArticles,
    getSortedArticlesBy,
}
