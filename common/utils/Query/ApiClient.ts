import axios, { AxiosError } from 'axios'
import {
    hasProperty,
    isDefined,
    isInstanceOf,
    isPlainObject,
    isString,
    isTruthy,
} from '../Predicate'
import { HttpStatus } from '../Server/HttpStatus'
import type { ApiFailure, ApiFailureEvent, ApiFailureHandler } from './ApiClient.types'
import type { Dictionary, Optional, VoidFunction } from '../Generics'

let handleSessionEnded: VoidFunction = () => undefined
let handleFailure: ApiFailureHandler = () => undefined

/** Whether a refusal has already been said out loud; a dead token is one event, not one per call. */
let hasRefusedSession = false

/** What a call that failed amounts to: an answer that refused it, none at all, or one that broke. */
const getFailureKind = (error: unknown): ApiFailure => {
    if (!isInstanceOf(error, AxiosError)) return 'other'
    if (!error.response) return 'network'
    if (error.response.status === HttpStatus.UNAUTHORIZED) return 'unauthorized'
    if (error.response.status === HttpStatus.FORBIDDEN) return 'forbidden'
    if (error.response.status >= HttpStatus.INTERNAL_SERVER_ERROR) return 'server'
    return 'other'
}

/** One field of the answer's body, where the body carries it as text. */
const getResponseText = (data: unknown, key: string): Optional<string> =>
    hasProperty(data, key) && isString(data[key]) ? data[key] : undefined

/** Whatever the answer carried for the client to act on, where it carried any. */
const getResponseData = (data: unknown): Optional<Dictionary> =>
    hasProperty(data, 'data') && isPlainObject(data.data) ? data.data : undefined

/** The failure as a notice reads it, which is the kind plus the words only this answer knows. */
const getFailureEvent = (error: unknown): ApiFailureEvent => {
    const kind = getFailureKind(error)
    if (!isInstanceOf(error, AxiosError) || !isDefined(error.response)) return { kind }

    const body = error.response.data

    return {
        kind,
        status: `${error.response.status} ${error.response.statusText}`.trim(),
        message: getResponseText(body, 'message'),
        title: getResponseText(body, 'title'),
        detail: getResponseText(body, 'detail'),
        data: getResponseData(body),
    }
}

/** Whether this request runs without a toast, because its caller shows the failure itself. */
const isToastSkipped = (error: unknown): boolean =>
    isInstanceOf(error, AxiosError) && isTruthy(error.config?.skipToast)

/**
 * The one axios instance every request goes through, so a response interceptor applies to all of
 * them rather than to whichever call remembered to handle its own failure.
 */
export const ApiClient = {
    instance: axios.create(),
    getFailureKind,
    /** Registers what the app does when the server says the session is over - the app decides. */
    onSessionEnded: (handler: VoidFunction) => (handleSessionEnded = handler),
    /** Registers what the app says about a failure nobody else worded - the app decides. */
    onFailure: (handler: ApiFailureHandler) => (handleFailure = handler),
}

ApiClient.instance.interceptors.response.use(
    (response) => {
        hasRefusedSession = false
        return response
    },
    (error: unknown) => {
        const event = getFailureEvent(error)
        const isRefusedSession = event.kind === 'unauthorized'
        const isAlreadyRefused = isRefusedSession && hasRefusedSession

        if (!isToastSkipped(error) && !isAlreadyRefused) handleFailure(event)
        if (isRefusedSession) hasRefusedSession = true
        if (isRefusedSession) handleSessionEnded()

        throw error
    },
)
