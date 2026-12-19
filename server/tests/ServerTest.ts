import { once } from 'node:events'
import { expect, vi } from 'vitest'
import { ServerMocks } from './Server.mocks'
import { SettingsService } from '../App/Settings'
import { UsersRepository, UsersUtils } from '../App/Users'
import type { AddressInfo } from 'node:net'
import type { Application } from 'express'
import type { ValidationResult } from 'joi'
import type { Dictionary, HttpStatusCode } from '@common-utils'
import type { IUser } from '../App/Users'
import type { SettingsInput } from '../App/Settings'

/**
 * The arrangement every server spec shares: a settings document to read, a user to collide with,
 * and a sender that answers without a network. The database itself is emptied between tests by
 * `setupTests.ts`, so each case starts from nothing.
 */
export const ServerTest = {
    Set: {
        /** Stores the settings singleton, with any field a case cares about overridden. */
        settings: (patch: Partial<SettingsInput> = {}) =>
            SettingsService.create(ServerMocks.settings.modify(patch).build()),
        /** Stores one user — the row a duplicate-name, duplicate-email or log-in case needs. */
        user: async (patch: Partial<IUser> = {}) => {
            const user = UsersRepository.create(ServerMocks.user.modify(patch).build())
            await UsersRepository.save(user)

            return user
        },
        /** Replaces the confirmation mail with a resolved promise, returning the spy. */
        emailAccepted: () =>
            vi.spyOn(UsersUtils, 'sendConfirmationEmail').mockResolvedValue(undefined),
    },
    Expect: {
        /** Asserts a Joi result carried no error. */
        valid: (result: ValidationResult) => expect(result.error).toBeUndefined(),
        /** Asserts a Joi result failed, and that it blamed `field` when one is named. */
        invalid: (result: ValidationResult, field?: string) => {
            expect(result.error).toBeDefined()
            if (field) expect(result.error?.details[0]?.path).toEqual([field])
        },
        /** Asserts the call was refused with `status` — the shape an `ApiError` reaches the middleware in. */
        refused: async (call: Promise<unknown>, status: HttpStatusCode) =>
            await expect(call).rejects.toMatchObject({ status }),
    },
    Serve: {
        /**
         * Starts the app on a free port, performs one request, and closes it again, so a spec never
         * owns a server across cases.
         */
        request: async (
            app: Application,
            path: string,
            method = 'GET',
            headers: Dictionary<string> = {},
            payload?: Dictionary,
        ) => {
            const server = app.listen()
            await once(server, 'listening')

            const { port } = server.address() as AddressInfo
            const response = await fetch(`http://127.0.0.1:${port}${path}`, {
                method,
                headers: payload ? { 'content-type': 'application/json', ...headers } : headers,
                body: payload ? JSON.stringify(payload) : undefined,
            })
            const text = await response.text()
            const isJson = response.headers.get('content-type')?.includes('application/json')
            const body: unknown = isJson ? (JSON.parse(text) as unknown) : text

            await new Promise<void>((resolve) => server.close(() => resolve()))

            return { status: response.status, body }
        },
    },
}
