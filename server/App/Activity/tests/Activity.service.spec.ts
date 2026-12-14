import { describe, expect, it } from 'vitest'
import { ActivityMocks } from './Activity.mocks'
import { ActivityTestUtils } from './Activity.spec.utils'
import { ActivityService } from '../Activity.service'
import { ActivityConstants } from '../Activity.constants'

const { Seed } = ActivityTestUtils
const { dates } = ActivityMocks

describe('ActivityService', () => {
    it('should merge every collection, newest first', async () => {
        await Seed.createVisit()
        await Seed.createLike()
        await Seed.createMessage()
        await Seed.createLog()

        const feed = await ActivityService.feed({})

        expect(feed.data.map((row) => row.type)).toEqual(['error', 'message', 'like', 'visit'])
        expect(feed.meta.totalItems).toBe(4)
    })

    it('should count each activity type into the context', async () => {
        await Seed.createVisit()
        await Seed.createLike()
        await Seed.createMessage()
        await Seed.createLog()

        const feed = await ActivityService.feed({})

        expect(feed.context).toEqual({ visits: 1, likes: 1, messages: 1, errors: 1 })
    })

    it('should read only the collection the type names', async () => {
        await Seed.createVisit()
        await Seed.createLike()

        const feed = await ActivityService.feed({ type: 'like' })

        expect(feed.data).toHaveLength(1)
        expect(feed.context).toEqual({ visits: 0, likes: 1, messages: 0, errors: 0 })
    })

    it('should match the path filter without regard to case', async () => {
        await Seed.createVisit({ path: '/Blog/Post' })
        await Seed.createVisit({ path: '/about' })

        const feed = await ActivityService.feed({ path: 'BLOG' })

        expect(feed.data).toHaveLength(1)
        expect(feed.data[0].path).toBe('/blog/post')
    })

    it('should exclude an event outside the date range', async () => {
        await Seed.createVisit()
        await Seed.createVisit({ path: '/later', visitDate: dates.later })

        const feed = await ActivityService.feed({
            type: 'visit',
            dateFrom: dates.day,
            dateTo: dates.day,
        })

        expect(feed.data).toHaveLength(1)
        expect(feed.data[0].path).toBe('/blog')
    })

    it('should keep an event falling exactly on the end of the date-to day', async () => {
        await Seed.createVisit()
        await Seed.createLog()

        const feed = await ActivityService.feed({ dateFrom: dates.day, dateTo: dates.day })

        expect(feed.data).toHaveLength(2)
    })

    it('should slice the requested page and report the page count', async () => {
        await Seed.createVisit()
        await Seed.createLike()
        await Seed.createMessage()
        await Seed.createLog()

        const feed = await ActivityService.feed({ pageNumber: '2', pageSize: '2' })

        expect(feed.data.map((row) => row.type)).toEqual(['like', 'visit'])
        expect(feed.meta).toEqual({ totalItems: 4, totalPages: 2, pageNumber: 2 })
    })

    it('should sort by path ascending when asked', async () => {
        await Seed.createVisit({ path: '/zeta' })
        await Seed.createVisit({ path: '/alpha' })

        const feed = await ActivityService.feed({ type: 'visit', sortBy: 'path', asc: 'true' })

        expect(feed.data.map((row) => row.path)).toEqual(['/alpha', '/zeta'])
    })

    it('should sort by type ascending when asked', async () => {
        await Seed.createVisit()
        await Seed.createLike()

        const feed = await ActivityService.feed({ sortBy: 'type', asc: 'true' })

        expect(feed.data.map((row) => row.type)).toEqual(['like', 'visit'])
    })

    it('should sort by datetime ascending when asked', async () => {
        await Seed.createVisit()
        await Seed.createLog()

        const feed = await ActivityService.feed({ sortBy: 'datetime', asc: 'true' })

        expect(feed.data.map((row) => row.type)).toEqual(['visit', 'error'])
    })

    it('should clamp a page number below the first page', async () => {
        await Seed.createVisit()

        const feed = await ActivityService.feed({ pageNumber: '0' })

        expect(feed.meta.pageNumber).toBe(ActivityConstants.feedLimits.pageNumber.min)
        expect(feed.data).toHaveLength(1)
    })

    it('should clamp a page size past the maximum', async () => {
        const { pageSize } = ActivityConstants.feedLimits
        await Seed.createVisits(pageSize.max + 1)

        const feed = await ActivityService.feed({ pageSize: String(pageSize.max + 1) })

        expect(feed.data).toHaveLength(pageSize.max)
        expect(feed.meta.totalPages).toBe(2)
    })
})
