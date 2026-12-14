import { RequestBuilder, HttpMethods } from '@common-ux/Test'
import { LikeQueriesMocks } from './Like.queries.mocks'

/**
 * Answers a like being registered, with the count the fixtures hold.
 */
const postLike = RequestBuilder({
    path: '/api/like',
    method: HttpMethods.POST,
    response: LikeQueriesMocks.postLike,
})

/**
 * Answers a read for one page's likes.
 */
const getLikes = RequestBuilder({
    path: '/api/like',
    method: HttpMethods.GET,
    response: LikeQueriesMocks.getLikes,
})

/**
 * Answers a read for every page's likes.
 */
const getLikeSummary = RequestBuilder({
    path: '/api/like',
    method: HttpMethods.GET,
    response: LikeQueriesMocks.getLikeSummary,
})

export const LikeQueriesMockHandlers = {
    Get: getLikes,
    GetSummary: getLikeSummary,
    Post: postLike,
    Defaults: [postLike],
}
