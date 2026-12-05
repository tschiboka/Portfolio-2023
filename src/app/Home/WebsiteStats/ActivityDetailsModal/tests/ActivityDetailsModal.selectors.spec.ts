import { ActivityDetailsModalSelectors } from '../ActivityDetailsModal.selectors'

const { getMode, getTitle } = ActivityDetailsModalSelectors

describe('ActivityDetailsModalSelectors', () => {
    describe('getTitle', () => {
        it('should name a message row', () => expect(getTitle('message')).toBe('Message Details'))

        it('should name an error row', () => expect(getTitle('error')).toBe('Error Details'))

        it('should fall back for a row that carries no details', () =>
            expect(getTitle('visit')).toBe('Event Details'))
    })

    describe('getMode', () => {
        it('should tone an error row as a failure', () => expect(getMode('error')).toBe('danger'))

        it('should tone every other row as information', () => expect(getMode('like')).toBe('info'))
    })
})
