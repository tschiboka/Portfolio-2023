import type { Dictionary } from '../Generics'

declare module 'axios' {
    interface AxiosRequestConfig {
        /** Set where the request runs without a toast, because its caller shows the failure itself. */
        skipToast?: boolean
    }
}

/** What a failed call amounts to, so a caller decides on the kind rather than on a status code. */
export type ApiFailure = 'unauthorized' | 'forbidden' | 'network' | 'server' | 'other'

/** One failure as the interceptor saw it, kept to what a notice can say without the response. */
export type ApiFailureEvent = {
    kind: ApiFailure
    /** The answer, already worded - `403 Forbidden`; absent when nothing came back. */
    status?: string
    /** What the server said, when it said anything a reader could be shown. */
    message?: string
    /** The headline the server wrote, where it wrote one worth showing as written. */
    title?: string
    /** The answer itself, where the server sent more than a message. */
    detail?: string
    /** Whatever the client needs in order to act on the failure. */
    data?: Dictionary
}

/** What the app says about a failure nobody else worded. */
export type ApiFailureHandler = (event: ApiFailureEvent) => void
