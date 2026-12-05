import { RegisterMocks } from './Register.mocks'
import { RegisterSchema } from '../Register.schema'
import type { MockBuilderType } from '@common-ux/Test/Server'
import type { RegistrationFormData } from '../Register.types'

/** True when the schema accepts the given form. */
const isValid = (
    form: MockBuilderType<RegistrationFormData> = RegisterMocks.registrationForm,
): boolean => RegisterSchema.schema.isValidSync(form.build())

/** Labels the specs share; the harness owns every element query. */
export const RegisterTestUtils = {
    isValid,
    labels: {
        form: 'Register form',
        fields: {
            fullName: 'Full name',
            userName: 'User name',
            email: 'Email',
            password: 'Password',
            confirm: 'Confirm',
        },
    },
}
