import path from 'node:path'
import { existsSync } from 'node:fs'
import { isInstanceOf } from '@common-utils'

/** Helpers the app composition and its middleware share. */
export const AppUtils = {
    /** True where the error is the OpenAPI validator's own refusal. */
    isValidationError: (err: unknown): err is Error & { status: number; errors: unknown[] } =>
        isInstanceOf(err, Error) && 'errors' in err && 'status' in err,
    /** The app API's entry point, resolved from the repo root or the server workspace. */
    getApiSpec: () =>
        [
            path.join(process.cwd(), 'api/app/openapi.yaml'),
            path.join(process.cwd(), '..', 'api/app/openapi.yaml'),
        ].find((candidate) => existsSync(candidate)),
}
