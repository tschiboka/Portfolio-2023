import { TestMocks } from '@common-mocks'
import { MockBuilder } from '@common-mocks/MockBuilder'
import type { RequestBuilderAnswered, RequestBuilderMock } from './RequestBuilder.spec.types'

/** The body the faked endpoint requires from its caller. */
const payloadFixture: RequestBuilderMock = {
    id: TestMocks.userId,
    userName: TestMocks.userName,
}

/** What the faked endpoint answers on success. */
const answeredFixture: RequestBuilderAnswered = {
    id: TestMocks.userId,
    message: TestMocks.message,
}

const payload = MockBuilder(payloadFixture)
const answered = MockBuilder(answeredFixture)

export const RequestBuilderMocks = {
    path: '/api/request-builder',
    payload,
    answered,
    otherPayload: payload.modify({ userName: TestMocks.otherUserId }),
    otherAnswered: answered.modify({ message: 'Other message' }),
}
