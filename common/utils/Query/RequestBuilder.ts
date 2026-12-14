import { ApiClient } from './ApiClient'
import { buildApiPath } from '../Paths'
import { Objects } from '../Objects'
import { hasLength, isDefined } from '../Predicate'
import { Regexp } from '../Regexp'
import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import type { PathKey, ServerGroup } from '../Paths'
import type { Dictionary } from '../Generics'

/**
 * One request: the path it addresses, the headers and body it carries, and the answer it returns,
 * so a caller never assembles an Axios config by hand.
 *
 * @example
 * await RequestBuilder.post('Visit').send()
 */
export class RequestBuilder {
    private baseUrl: string
    private subpath = ''

    private headers: Dictionary<string> = {}
    private queryParams: Dictionary = {}
    private pathParams: Dictionary<string | number> = {}
    private isToastSkipped = false

    /**
     * Creates a new request builder for the given API path.
     * @param pathName - The API route key used to resolve the base URL.
     * @param group - The `Paths.Server` group the key lives in. Defaults to `'Api'`.
     * @throws If `pathName` is falsy.
     */
    constructor(pathName: PathKey, group: ServerGroup = 'Api') {
        if (!pathName) throw new Error('RequestBuilder: pathName is required')

        this.baseUrl = buildApiPath(pathName, group)
    }

    // -----------------------
    // SUBPATH (SAFE APPEND ONLY)
    // -----------------------
    /**
     * Appends a subpath segment to the base URL.
     * Leading/trailing slashes are normalized automatically.
     * @param subpath - The subpath to append. If empty or falsy, returns `this` unchanged.
     */
    setSubpath(subpath: string): this {
        if (!subpath) return this

        this.subpath = `${this.subpath.replace(Regexp.TrailingSlash, '')}/${subpath.replace(Regexp.SurroundingSlash, '')}`
        return this
    }

    // -----------------------
    // PARAMS (PATH VARIABLES)
    // -----------------------
    /**
     * Replaces all path parameters with the given key-value pairs.
     * `null` / `undefined` values are stripped out.
     */
    setParams(params: Dictionary<string | number>): this {
        this.pathParams = this.clean(params)
        return this
    }

    /**
     * Merges the given parameters into the existing path parameters.
     * `null` / `undefined` values are stripped out.
     */
    appendParams(params: Dictionary<string | number>): this {
        this.pathParams = {
            ...this.pathParams,
            ...this.clean(params),
        }
        return this
    }

    /**
     * Removes one or more path parameters by key.
     */
    removeParams(...keys: string[]): this {
        keys.forEach((key) => delete this.pathParams[key])

        return this
    }

    /**
     * Removes all path parameters.
     */
    resetParams(): this {
        this.pathParams = {}
        return this
    }

    // -----------------------
    // QUERY
    // -----------------------
    /**
     * Replaces all query-string parameters with the given key-value pairs.
     * `null` / `undefined` values are stripped out.
     */
    setQuery(params: Dictionary): this {
        this.queryParams = this.clean(params)
        return this
    }

    /**
     * Merges the given parameters into the existing query-string parameters.
     * `null` / `undefined` values are stripped out.
     */
    appendQuery(params: Dictionary): this {
        this.queryParams = {
            ...this.queryParams,
            ...this.clean(params),
        }
        return this
    }

    /**
     * Removes one or more query-string parameters by key.
     */
    removeQuery(...keys: string[]): this {
        keys.forEach((key) => delete this.queryParams[key])

        return this
    }

    /**
     * Removes all query-string parameters.
     */
    resetQuery(): this {
        this.queryParams = {}
        return this
    }

    // -----------------------
    // AUTH
    // -----------------------
    /**
     * Sets the `x-auth-token` header to the provided token, when present.
     */
    withAuthToken(token?: string): this {
        if (token) this.headers['x-auth-token'] = token

        return this
    }

    // -----------------------
    // NOTICE
    // -----------------------
    /**
     * Runs this request without a toast, for a caller that shows the failure itself.
     */
    skipToast(): this {
        this.isToastSkipped = true
        return this
    }

    // -----------------------
    // HEADERS
    // -----------------------
    /**
     * Sets a custom HTTP header.
     */
    withHeader(key: string, value: string): this {
        this.headers[key] = value
        return this
    }

    /**
     * Removes a previously set HTTP header by key.
     */
    removeHeader(key: string): this {
        delete this.headers[key]
        return this
    }

    /**
     * Removes all custom HTTP headers.
     */
    resetHeaders(): this {
        this.headers = {}
        return this
    }

    // -----------------------
    // BUILD
    // -----------------------
    /**
     * Resolves the final URL and returns an object with HTTP method helpers
     * (`get`, `post`, `put`, `patch`, `delete`, `head`, `options`) that
     * execute the request via Axios.
     */
    build(): {
        get: <T = unknown>() => Promise<AxiosResponse<T>>
        post: <T = unknown>(payload?: object) => Promise<AxiosResponse<T>>
        put: <T = unknown>(payload?: object) => Promise<AxiosResponse<T>>
        patch: <T = unknown>(payload?: object) => Promise<AxiosResponse<T>>
        delete: <T = unknown>() => Promise<AxiosResponse<T>>
        head: <T = unknown>() => Promise<AxiosResponse<T>>
        options: <T = unknown>() => Promise<AxiosResponse<T>>
    } {
        const resolvedUrl = this.resolveUrl()
        const finalUrl = this.resolvePathParams(resolvedUrl)

        const config: AxiosRequestConfig = {}

        if (hasLength(Object.keys(this.headers))) config.headers = this.headers

        if (hasLength(Object.keys(this.queryParams))) config.params = this.queryParams

        if (this.isToastSkipped) config.skipToast = true

        return {
            get: <T = unknown>() => ApiClient.instance.get<T>(finalUrl, config),
            post: <T = unknown>(payload?: object) =>
                ApiClient.instance.post<T>(finalUrl, payload, config),
            put: <T = unknown>(payload?: object) =>
                ApiClient.instance.put<T>(finalUrl, payload, config),
            patch: <T = unknown>(payload?: object) =>
                ApiClient.instance.patch<T>(finalUrl, payload, config),
            delete: <T = unknown>() => ApiClient.instance.delete<T>(finalUrl, config),
            head: <T = unknown>() => ApiClient.instance.head<T>(finalUrl, config),
            options: <T = unknown>() => ApiClient.instance.options<T>(finalUrl, config),
        }
    }

    // -----------------------
    // URL RESOLUTION
    // -----------------------
    /** Combines `baseUrl` with the optional `subpath`. */
    private resolveUrl(): string {
        const base = this.baseUrl.replace(Regexp.TrailingSlash, '')
        const sub = this.subpath ? `/${this.subpath.replace(Regexp.LeadingSlash, '')}` : ''

        return `${base}${sub}`
    }

    /**
     * Replaces `:key` placeholders in the URL with their encoded values
     * from {@link pathParams}.
     */
    private resolvePathParams(url: string): string {
        return Object.entries(this.pathParams).reduce(
            (acc, [key, value]) => acc.replace(`:${key}`, encodeURIComponent(String(value))),
            url,
        )
    }

    // -----------------------
    // INTERNAL
    // -----------------------
    /**
     * Returns a copy of the object with all `null` / `undefined` entries removed.
     */
    private clean<T extends Dictionary>(params: T): T {
        return Objects.fromEntries<T>(Object.entries(params).filter(([, v]) => isDefined(v)))
    }
}
