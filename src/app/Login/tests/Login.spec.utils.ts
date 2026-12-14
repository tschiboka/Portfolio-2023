import { LoginMocks } from './Login.mocks'
import { LoginSchema } from '../Login.schema'
import type { MockBuilderType } from '@common-ux/Test/Server'
import type { LoginFormData } from '../Login.types'

/** True when the schema accepts the given form. */
const isValid = (form: MockBuilderType<LoginFormData> = LoginMocks.credentials): boolean =>
    LoginSchema.schema.isValidSync(form.build())

/** An address of exactly the length given: a local part, then the shortest dotted domain. */
const buildEmailOfLength = (length: number): string => {
    const domain = '@b.co'

    return `${'a'.repeat(length - domain.length)}${domain}`
}

/** Labels the specs share; the harness owns every element query. */
export const LoginTestUtils = {
    isValid,
    buildEmailOfLength,
    labels: { form: 'Login form', fields: { email: 'Email', password: 'Password' } },
}
