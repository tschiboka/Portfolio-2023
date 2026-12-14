import { describe, expect, it } from 'vitest'
import { ActivityMocks } from './Activity.mocks'
import { ActivityTransformers } from '../Activity.transformers'
import { VisitModel } from '../../Visit'
import { LikeModel } from '../../Like'
import { MessageModel } from '../../Message'
import { LogModel } from '../../Log'
import type { ActivityErrorDetails, ActivityMessageDetails } from '@common-types'

const { dates } = ActivityMocks

describe('ActivityTransformers', () => {
    describe('visit', () =>
        it('should map a visit to a feed row with no details', () => {
            const doc = new VisitModel(ActivityMocks.visit.build())
            const row = ActivityTransformers.toVisitEvent(doc)

            expect(row.id).toBe(String(doc._id))
            expect(row.path).toBe('/blog')
            expect(row.type).toBe('visit')
            expect(new Date(row.datetime).getTime()).toBe(dates.base.getTime())
            expect(row.details).toBeUndefined()
        }))

    describe('like', () =>
        it('should map a like to a feed row dated by its own column', () => {
            const doc = new LikeModel(ActivityMocks.like.build())
            const row = ActivityTransformers.toLikeEvent(doc)

            expect(row.path).toBe('/projects')
            expect(row.type).toBe('like')
            expect(new Date(row.datetime).getTime()).toBeGreaterThan(dates.base.getTime())
        }))

    describe('message', () =>
        it('should carry the message payload as details', () => {
            const doc = new MessageModel(ActivityMocks.message.build())
            const row = ActivityTransformers.toMessageEvent(doc)
            const details = JSON.parse(String(row.details)) as ActivityMessageDetails

            expect(row.path).toBe(`message/${String(doc._id)}`)
            expect(details.name).toBe(ActivityMocks.message.build().name)
            expect(details.message).toBe(ActivityMocks.message.build().message)
            expect(details.phone).toBeNull()
            expect(details.isRead).toBe(false)
        }))

    describe('error', () =>
        it('should name the row after the failing call', () => {
            const doc = new LogModel(ActivityMocks.log.build())
            const row = ActivityTransformers.toErrorEvent(doc)
            const details = JSON.parse(String(row.details)) as ActivityErrorDetails

            expect(row.path).toBe(`error/${String(doc.name)}`)
            expect(row.type).toBe('error')
            expect(details.stack).toBe(ActivityMocks.log.build().stack)
        }))

    describe('error fallback', () =>
        it('should name an unnamed log unknown', () => {
            const doc = new LogModel(ActivityMocks.log.modify({ name: undefined }).build())
            const row = ActivityTransformers.toErrorEvent(doc)

            expect(row.path).toBe('error/unknown')
        }))
})
