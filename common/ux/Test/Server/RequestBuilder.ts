import { http, HttpResponse, JsonBodyType } from 'msw'
import { ApiMessage, HttpStatus, Objects } from '@common-utils'
import { MockBuilder } from '@common-mocks/MockBuilder'
import type { Dictionary, VoidFunction } from '@common-utils'
import type { MockBuilderType } from '@common-mocks/MockBuilder'
import type { RequestBuilderProps, RequestBuilderResult } from './RequestBuilder.types'

export { HttpMethods } from './RequestBuilder.types'

const BASE_URL = process.env.VITE_API_BASE_URL ?? 'http://localhost:5000'

/** The absolute URL a handler intercepts — the one a spec must address too. */
export const getHandlerUrl = (path: string): string => `${BASE_URL}${path}`

const corsHeaders = { 'Access-Control-Allow-Origin': '*' }

export const RequestBuilder = <T extends JsonBodyType>(
    options: RequestBuilderProps<T>,
): RequestBuilderResult<T> => {
    const {
        path,
        method,
        request,
        response,
        error,
        status = HttpStatus.OK,
        once = false,
        hold = false,
    } = options
    /** Settled by `release`, so a held handler waits for the test rather than for a clock. */
    let release: VoidFunction = () => {}
    const held = new Promise<boolean>((resolve) => (release = () => resolve(true)))

    let callCount = 0

    const requiredBody = request?.build()

    const resolvedResponse =
        'build' in (response as object) ? (response as MockBuilderType<T>).build() : (response as T)

    return {
        build: () =>
            http[method](
                getHandlerUrl(path),
                async ({ request: incoming }) => {
                    callCount += 1

                    if (hold) await held

                    if (error) return HttpResponse.error()

                    if (requiredBody) {
                        const sentBody = (await incoming.json()) as Dictionary

                        // A declared `request` is a contract: a different body is answered with
                        // 400, so a spec proves what the client sends, not only what it receives.
                        if (!Objects.shallowEqual(sentBody, requiredBody)) {
                            console.error(
                                [
                                    '',
                                    `✖ ${method.toUpperCase()} ${path} — request body rejected`,
                                    `   sent:     ${JSON.stringify(sentBody)}`,
                                    `   required: ${JSON.stringify(requiredBody)}`,
                                    '',
                                ].join('\n'),
                            )

                            return HttpResponse.json(
                                { message: ApiMessage.invalid('request body') },
                                { status: HttpStatus.BAD_REQUEST, headers: corsHeaders },
                            )
                        }
                    }

                    return HttpResponse.json(resolvedResponse, { status, headers: corsHeaders })
                },
                { once },
            ),
        updateResponse: (modifier) =>
            RequestBuilder({
                ...options,
                response: modifier(MockBuilder(resolvedResponse)),
            }),
        reject: (status, response) =>
            RequestBuilder<JsonBodyType>({
                path,
                method,
                status,
                response,
                request: options.request,
                error: options.error,
                once: options.once,
                hold: options.hold,
            }),
        release,
        callCount: () => callCount,
    }
}
