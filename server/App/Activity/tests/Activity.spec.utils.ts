import { Arrays } from '@common-utils'
import { ActivityMocks } from './Activity.mocks'
import { ActivityRouter } from '../Activity.router'
import { App } from '../../App'
import { AppMiddleware } from '../../App.middleware'
import { VisitModel } from '../../Visit'
import { LikeModel } from '../../Like'
import { MessageModel } from '../../Message'
import { LogModel } from '../../Log'
import type { Application } from 'express'
import type { IVisit } from '../../Visit'
import type { ILike } from '../../Like'
import type { IMessage } from '../../Message'
import type { ILog } from '../../Log'

/** Stores one activity document, so a case arranges the feed instead of restating a document. */
const createVisit = (patch: Partial<IVisit> = {}) =>
    VisitModel.create(ActivityMocks.visit.modify(patch).build())

/** Stores one like. */
const createLike = (patch: Partial<ILike> = {}) =>
    LikeModel.create(ActivityMocks.like.modify(patch).build())

/** Stores one contact message. */
const createMessage = (patch: Partial<IMessage> = {}) =>
    MessageModel.create(ActivityMocks.message.modify(patch).build())

/** Stores one error log. */
const createLog = (patch: Partial<ILog> = {}) =>
    LogModel.create(ActivityMocks.log.modify(patch).build())

/** Stores `count` visits, so a case can walk past the feed's own paging bounds. */
const createVisits = (count: number) =>
    VisitModel.insertMany(
        Arrays.generate(count, (index) =>
            ActivityMocks.visit.modify({ path: `/page/${index}` }).build(),
        ),
    )

/** The app `server/index.ts` builds — router first, error handler after — with only this router. */
const createApp = (): Application => {
    const application = App.create()
    application.use('/api/activity', ActivityRouter)
    application.use(AppMiddleware.error)

    return application
}

export const ActivityTestUtils = {
    Seed: { createVisit, createLike, createMessage, createLog, createVisits },
    createApp,
}
