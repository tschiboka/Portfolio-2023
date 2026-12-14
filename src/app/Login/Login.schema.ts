import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { Regexp, ValidationMessage } from '@common-utils'
import { LoginConstants } from './Login.constants'
import type { ObjectSchema } from 'yup'
import type { LoginFormData } from './Login.types'

const { email, password } = LoginConstants.fieldLimits

const schema: ObjectSchema<LoginFormData> = yup.object({
    email: yup
        .string()
        .required(ValidationMessage.Required('email'))
        .min(email.min, ValidationMessage.Bound('email', email.min, 'characters', 'at least'))
        .max(email.max, ValidationMessage.Bound('email', email.max, 'characters', 'under'))
        .matches(Regexp.Email, ValidationMessage.Invalid('email')),
    password: yup
        .string()
        .required(ValidationMessage.Required('password'))
        .min(
            password.min,
            ValidationMessage.Bound('password', password.min, 'characters', 'at least'),
        )
        .max(
            password.max,
            ValidationMessage.Bound('password', password.max, 'characters', 'under'),
        ),
})

export const LoginSchema = { schema, resolver: yupResolver(schema) }
