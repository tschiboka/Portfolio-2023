import { HttpMethods, RequestBuilder } from '@common-ux/Test'
import { WebsiteStatsMocks } from './WebsiteStats.mocks'

/** GET /api/activity/admin — answers the first page of the activity feed. */
const getActivityFeed = RequestBuilder({
    path: '/api/activity/admin',
    method: HttpMethods.GET,
    response: WebsiteStatsMocks.activityFeed,
})

export const WebsiteStatsMockHandlers = {
    Get: getActivityFeed,
    Defaults: [getActivityFeed],
}
