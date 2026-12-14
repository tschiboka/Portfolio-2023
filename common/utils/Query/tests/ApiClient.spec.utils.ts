import { AxiosError } from 'axios'
import { ApiClient } from '../ApiClient'
import type { AxiosAdapter, AxiosResponse } from 'axios'

/** The adapter the instance ships with, put back once a case has borrowed it. */
const originalAdapter = ApiClient.instance.defaults.adapter

/** An answer the server sent and then refused, shaped the way axios hands it over. */
const createResponse = (status: number): AxiosResponse =>
    ({ status, statusText: 'Refused', data: undefined, headers: {}, config: {} }) as AxiosResponse

/** An adapter that refuses every call with the status given, rejecting rather than awaiting. */
const createRefusal =
    (status: number): AxiosAdapter =>
    (config) =>
        Promise.reject(
            new AxiosError(
                'refused',
                'ERR_BAD_RESPONSE',
                config,
                undefined,
                createResponse(status),
            ),
        )

/** The same refusal, carrying the body the answer wrote. */
const createRefusalCarrying =
    (status: number, data: object): AxiosAdapter =>
    (config) =>
        Promise.reject(
            new AxiosError('refused', 'ERR_BAD_RESPONSE', config, undefined, {
                ...createResponse(status),
                data,
            }),
        )

/** The handler the app registers, so a case can count how often the session was ended. */
const onSessionEnded = vi.fn()

/** The handler the app registers for failures, so a case can read what it was handed. */
const onFailure = vi.fn()

export const ApiClientTestUtils = {
    originalAdapter,
    createResponse,
    createRefusal,
    createRefusalCarrying,
    onSessionEnded,
    onFailure,
}
