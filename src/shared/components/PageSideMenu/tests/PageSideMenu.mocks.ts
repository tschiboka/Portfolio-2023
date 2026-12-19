import { TestMocks } from '@common-mocks'
import type { LikeCount, PostLikeResponse, VisitCount } from '@api/app'

const likes: LikeCount = { likes: 0 }
const likesWithCount: LikeCount = { likes: 5 }
const visits: VisitCount = { visits: 0 }
const visitsWithCount: VisitCount = { visits: 42 }
const postLikeSuccess: PostLikeResponse = {
    like: { path: '/projects', likeDate: TestMocks.createdAt },
}

export const PageSideMenuMocks = {
    likes,
    likesWithCount,
    visits,
    visitsWithCount,
    postLikeSuccess,
}
