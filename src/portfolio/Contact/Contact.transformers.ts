/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Transformer, Regexp } from '@common-utils'
import type { PostMessagePayload } from '@api/app'
import type { ContactFormData } from './Contact.types'

/**
 * Maps the contact form's fields onto the API's message payload.
 *
 * @param data - the form's values.
 */
const Post = (data: ContactFormData): PostMessagePayload => ({
    name: data.name,
    email: data.email.toLowerCase(),
    phone: data.phone.replace(Regexp.NonDigit, '') || undefined,
    message: data.message,
})

export const ContactTransformers = Transformer.Client<ContactFormData, PostMessagePayload>({ Post })
