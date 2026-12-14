import { http, HttpResponse, JsonBodyType } from 'msw'
import { Server, ApiMessage, Objects } from '@common-utils'
import { MockBuilder } from '@common-mocks/MockBuilder'
import type { Dictionary, VoidFunction } from '@common-utils'
import type { MockBuilderType } from '@common-mocks/MockBuilder'
import type { RequestBuilderProps, RequestBuilderResult } from './RequestBuilder.types'

/**
 * One fake endpoint: the request it expects, the answer it gives, and the way to hold, release or
 * count a call. A spec addresses it by the URL `RequestBuilder.url` builds — the absolute one a
 * handler intercepts, and therefore the one a spec must address too.
 *
 * @template T - the answer's body type, which the caller names.
 * @param options - the endpoint's path, verb, payload and outcome.
 * @returns the handler, with its call count and the release a held answer waits for.
 * @example
 * RequestBuilder({ method: HttpMethods.GET, path: '/api/visit', response: Visits })
 */
export const RequestBuilder = Object.assign(
    <T extends JsonBodyType>(options: RequestBuilderProps<T>): RequestBuilderResult<T> => {
        const {
            path,
            method,
            request,
            response,
            error,
            status = Server.HttpStatus.OK,
            once = false,
            hold = false,
        } = options
        /** Settled by `release`, so a held handler waits for the test rather than for a clock. */
        let release: VoidFunction = () => {}
        const held = new Promise<boolean>((resolve) => (release = () => resolve(true)))

        let callCount = 0

        const requiredBody = request?.build()

        const resolvedResponse =
            'build' in (response as object)
                ? (response as MockBuilderType<T>).build()
                : (response as T)

        return {
            build: () =>
                http[method](
                    RequestBuilder.url(path),
                    async ({ request: incoming }) => {
                        callCount += 1

                        if (hold) await held

                        if (error) return HttpResponse.error()

                        if (requiredBody) {
                            const sentBody = (await incoming.json()) as Dictionary

                            // A declared `request` is a contract: a different body is answered with
                            // 400, so a spec proves what the client sends, not only what it receives.
                            if (!Objects.isShallowEqual(sentBody, requiredBody)) {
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
                                    {
                                        status: Server.HttpStatus.BAD_REQUEST,
                                        headers: { 'Access-Control-Allow-Origin': '*' },
                                    },
                                )
                            }
                        }

                        return HttpResponse.json(resolvedResponse, {
                            status,
                            headers: { 'Access-Control-Allow-Origin': '*' },
                        })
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
    },
    {
        url: (path: string): string =>
            `${process.env.VITE_API_BASE_URL ?? 'http://localhost:5000'}${path}`,
    },
)
