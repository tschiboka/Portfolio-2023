import { DateTime } from '@common-utils'
import type { ActivityEventResource } from '@api/app'
import type { ActivityErrorEvent, ActivityMessageEvent } from './Activity.types'
import type { IVisit } from '../Visit'
import type { ILike } from '../Like'
import type { IMessage } from '../Message'
import type { ILog } from '../Log'

export const ActivityTransformers = {
    /**
     * Maps a raw visit doc to an {@link ActivityEventResource}.
     *
     * @param doc - the raw visit document.
     */
    toVisitEvent: (doc: IVisit): ActivityEventResource => ({
        id: String(doc._id),
        datetime: DateTime.Format.toIso(doc.visitDate),
        path: doc.path,
        type: 'visit',
    }),
    /**
     * Maps a raw like doc to an {@link ActivityEventResource}.
     *
     * @param doc - the raw like document.
     */
    toLikeEvent: (doc: ILike): ActivityEventResource => ({
        id: String(doc._id),
        datetime: DateTime.Format.toIso(doc.likeDate),
        path: doc.path,
        type: 'like',
    }),
    /**
     * Maps a raw message doc to an {@link ActivityEventResource} with its detail payload.
     *
     * @param doc - the raw message document.
     */
    toMessageEvent: (doc: IMessage): ActivityMessageEvent => ({
        id: String(doc._id),
        datetime: DateTime.Format.toIso(doc.date),
        path: `message/${String(doc._id)}`,
        type: 'message',
        details: {
            name: doc.name,
            email: doc.email,
            phone: doc.phone ?? null,
            message: doc.message,
            isRead: doc.isRead,
        },
    }),
    /**
     * Maps a raw error-log doc to an {@link ActivityEventResource} with its detail payload.
     *
     * @param doc - the raw log document.
     */
    toErrorEvent: (doc: ILog): ActivityErrorEvent => ({
        id: String(doc._id),
        datetime: DateTime.Format.toIso(doc.timestamp),
        path: `error/${doc.name ?? 'unknown'}`,
        type: 'error',
        details: {
            name: doc.name ?? 'unknown',
            message: doc.message,
            stack: doc.stack,
        },
    }),
}
