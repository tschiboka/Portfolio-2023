import userEvent from '@testing-library/user-event'
import { screen, within, waitFor } from '@testing-library/react'
import { isDefined, isError, isFunction } from '@common-utils'
import type { UserEvent } from '@testing-library/user-event'
import type { Dictionary, Nullish } from '@common-utils'
import type { Scope } from './Accessor.types'

/**
 * The base every test accessor extends, and the queries every screen it reaches carries.
 *
 * @example
 * class PillAccessor extends Accessor {}
 */
export class Accessor {
    // Every accessor error, in one vocabulary: "Context: not found (detail)".
    static readonly Errors = {
        notFound: (context: string, detail?: string): Error =>
            new Error(`${context}: not found${detail ? ` (${detail})` : ''}`),
        multiple: (context: string, detail: string): Error =>
            new Error(`${context}: more than one match (${detail})`),
        notRendered: (context: string): Error =>
            new Error(`${context}: call Render() before using the harness`),
        conflicting: (context: string, detail: string): Error => new Error(`${context}: ${detail}`),
        failed: (context: string, error: unknown): Error =>
            new Error(`${context}: ${isError(error) ? error.message : String(error)}`),
        navigation: (expected: string, actual?: string): Error =>
            new Error(
                `Expected navigation to "${expected}", actual: ${actual ? `"${actual}"` : 'none'}`,
            ),
    }

    static screen = screen // centralised RTL screen — for portaled/global queries
    protected element: HTMLElement // root DOM element this accessor is bound to
    protected scope: Scope // within(element) — scoped queries
    protected context: string // hierarchical caller chain for error messages
    private static _user: UserEvent // singleton user-event instance

    // `delay: null` skips the per-event setTimeout hop that the default `0` still schedules.
    private static readonly _userOptions = { delay: null }

    static get user(): UserEvent {
        if (!Accessor._user) Accessor._user = userEvent.setup(Accessor._userOptions)
        return Accessor._user
    }

    static resetUser(): void {
        Accessor._user = userEvent.setup(Accessor._userOptions)
    }

    constructor(element: Nullish<HTMLElement>, context = 'Accessor') {
        if (!element) throw Accessor.Errors.notFound(context)
        this.element = element
        this.scope = within(element)
        this.context = context
    }

    /** The element this accessor is bound to, so a holder can assert on it without querying again. */
    get node(): HTMLElement {
        return this.element
    }

    // querySelector + throw if null — for elements that must exist
    protected require(selector: string): HTMLElement {
        const el = this.element.querySelector(selector)
        if (!el) throw Accessor.Errors.notFound(this.context, selector)
        return el as HTMLElement
    }

    // Base getters available on every accessor — subclasses extend via: get Get() { return { ...super.Get, ... } }
    get Get() {
        return {
            attribute: (name: string) => this.element.getAttribute(name),
            byLabel: (label: string) => this.scope.getByLabelText(label),
            byText: (text: string | RegExp) => this.scope.getByText(text),
            className: () => this.element.className,
            style: () => this.element.style,
            tagName: () => this.element.tagName,
            textContent: () => this.element.textContent,
        }
    }

    // Base actions available on every accessor — subclasses extend via: get Do() { return { ...super.Do, ... } }
    get Do() {
        return {
            click: async () => await Accessor.user.click(this.element),
            hover: async () => await Accessor.user.hover(this.element),
            unhover: async () => await Accessor.user.unhover(this.element),
            focus: () => this.element.focus(),
            keyboard: async (key: string) => await Accessor.user.keyboard(key),
        }
    }

    // Auto-generated via Proxy over Get — wraps each Get method in try-catch, returns boolean.
    // Usage: dateInput.Has.calendar() → true/false. Never throws.
    get Has(): Dictionary<(...args: unknown[]) => boolean> {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access
        const get = (this as any).Get as Dictionary<(...args: unknown[]) => unknown>
        return new Proxy(
            {},
            {
                get: (_, prop: string) => {
                    if (!isFunction(get[prop])) return undefined
                    return (...args: unknown[]) => {
                        try {
                            return isDefined(get[prop](...args))
                        } catch {
                            return false
                        }
                    }
                },
            },
        )
    }

    // Auto-generated via Proxy over Get — wraps each Get method in waitFor().
    // Usage: await table.Wait.heading('Users'). Retries until Get succeeds.
    // Delegates 100% to RTL's waitFor — no custom retry logic or timeouts.
    get Wait(): Dictionary<(...args: unknown[]) => Promise<unknown>> {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access
        const get = (this as any).Get as Dictionary<(...args: unknown[]) => unknown>
        return new Proxy(
            {},
            {
                get: (_, prop: string) => {
                    if (!isFunction(get[prop])) return undefined
                    return (...args: unknown[]) => waitFor(() => get[prop](...args))
                },
            },
        )
    }
}
