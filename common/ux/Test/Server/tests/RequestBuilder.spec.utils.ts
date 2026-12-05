import { RequestBuilderMocks } from './RequestBuilder.mocks'
import { RequestBuilder, HttpMethods, getHandlerUrl } from '..'
import type { RequestHandler } from 'msw'
import type { Dictionary } from '@common-utils'

const { path, payload, answered } = RequestBuilderMocks

const url = getHandlerUrl(path)

/** Executes a built handler against the body a caller sends, without a network. */
const run = (handler: RequestHandler, body: Dictionary = payload.build()) =>
    handler.run({
        request: new Request(url, { method: 'POST', body: JSON.stringify(body) }),
        requestId: 'request-builder-spec',
    })

/** A POST handler on the faked endpoint, with the case's options folded in. */
const post = (options: Partial<Parameters<typeof RequestBuilder>[0]> = {}) =>
    RequestBuilder({ path, method: HttpMethods.POST, response: answered, ...options }).build()

export const RequestBuilderTestUtils = { url, run, post }
