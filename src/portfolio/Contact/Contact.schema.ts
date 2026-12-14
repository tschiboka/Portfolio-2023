/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { hasLength, isDigits, isString, Regexp, ValidationMessage } from '@common-utils'
import { ContactConstants } from './Contact.constants'
import type { ObjectSchema } from 'yup'
import type { Predicate } from '@common-utils'
import type { ContactFormData } from './Contact.types'

const { fieldLimits } = ContactConstants
const { name, email, phone, message } = fieldLimits

/**
 * A rule that only applies once something is typed — an empty phone is not a wrong one.
 *
 * @param rule - the rule to apply to a filled value.
 */
const applyWhenFilled =
    (rule: Predicate<string>) =>
    (value?: string): boolean =>
        isString(value) && hasLength(value) ? rule(value) : true

/**
 * What a message must carry before it is sent: a name, an address, an optional phone, and the
 * message itself, each within the length its field allows.
 */
const schema: ObjectSchema<ContactFormData> = yup.object({
    name: yup
        .string()
        .required()
        .max(name.max)
        .matches(Regexp.NameText, {
            message: ValidationMessage.Allowed('name', "letters, space, ' and -"),
        }),
    email: yup
        .string()
        .required()
        .min(email.min)
        .max(email.max)
        .email(ValidationMessage.Invalid('email', 'a valid email address')),
    phone: yup
        .string()
        .defined()
        .default('')
        .test(
            'phone-format',
            ValidationMessage.Invalid('phone', 'a valid phone number'),
            applyWhenFilled(isDigits),
        )
        .test(
            'phone-min',
            ValidationMessage.Bound('phone', phone.min, 'digits', 'at least'),
            applyWhenFilled((value) => value.length >= phone.min),
        )
        .test(
            'phone-max',
            ValidationMessage.Bound('phone', phone.max, 'digits', 'at most'),
            applyWhenFilled((value) => value.length <= phone.max),
        ),
    message: yup
        .string()
        .required()
        .min(message.min, ValidationMessage.Bound('message', message.min, 'characters', 'at least'))
        .max(message.max)
        .matches(Regexp.ContactMessage, {
            message: ValidationMessage.Allowed('message', 'letters, numbers and punctuation'),
        }),
})

export const ContactSchema = { schema, resolver: yupResolver(schema) }
