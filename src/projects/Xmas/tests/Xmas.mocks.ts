import type { UserResource } from '@api/app'
import type {
    GetXmasCandlesResponse,
    GetXmasMessagesResponse,
    GetXmasPingResponse,
    PostXmasMessageResponse,
    PutXmasCandlesResponse,
    XmasMessageResource,
} from '@api/projects'

const user: UserResource = {
    id: 'test-user-id',
    userName: 'TestUser',
    email: 'test@example.com',
    fullName: 'Test User',
}

const xmasPing: GetXmasPingResponse = {
    data: { message: 'Xmas API is running' },
}

const xmasMessages: XmasMessageResource[] = [
    {
        _id: '1',
        name: 'TestUser',
        message: 'Merry Christmas!',
        isRead: false,
        userId: 'test-user-id',
        createdAt: '2025-12-24T10:00:00.000Z',
        updatedAt: '2025-12-24T10:00:00.000Z',
    },
    {
        _id: '2',
        name: 'Friend',
        message: 'Happy holidays!',
        isRead: false,
        userId: 'other-user-id',
        createdAt: '2025-12-25T12:00:00.000Z',
        updatedAt: '2025-12-25T12:00:00.000Z',
    },
]

const xmasMessagesResponse: GetXmasMessagesResponse = {
    data: xmasMessages,
}

const postMessageSuccess: PostXmasMessageResponse = {
    message: 'Message sent successfully',
}

const xmasCandles: GetXmasCandlesResponse = {
    data: {
        candles: {
            _id: 'candles-1',
            candle1: true,
            candle2: false,
            candle3: true,
            candle4: false,
        },
    },
}

const putCandlesSuccess: PutXmasCandlesResponse = {
    data: {
        candles: {
            _id: 'candles-1',
            candle1: true,
            candle2: true,
            candle3: true,
            candle4: false,
        },
    },
}

export const XmasMocks = {
    user,
    xmasPing,
    xmasMessages,
    xmasMessagesResponse,
    postMessageSuccess,
    xmasCandles,
    putCandlesSuccess,
}
