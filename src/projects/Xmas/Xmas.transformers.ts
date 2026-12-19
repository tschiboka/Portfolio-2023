/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import moment from 'moment'
import { Transformer, DateTime } from '@common-utils'
import type { UserResource } from '@api/app'
import type { PostXmasMessagePayload, XmasMessageResource } from '@api/projects'
import type { XmasFormData, XmasMessageRow } from './Xmas.types'

/**
 * Maps the form onto the request the message is posted with.
 *
 * @param data - the values the form holds.
 * @param user - the reader who signed it.
 * @returns the request body.
 */
const Post = (data: XmasFormData, user?: UserResource): PostXmasMessagePayload => ({
    name: data.name,
    message: data.message,
    userId: user!.id!,
})

/**
 * Maps one message onto the row the tables render.
 *
 * @param message - the message as the server sends it.
 * @returns the row, with its date formatted.
 */
const toMessageRow = ({ createdAt, ...rest }: XmasMessageResource): XmasMessageRow => ({
    ...rest,
    date: moment(createdAt).format(DateTime.Formats.DisplayDateTime),
})

export const XmasTransformers = {
    ...Transformer.Client<XmasFormData, PostXmasMessagePayload, UserResource>({ Post }),
    toMessageRow,
}
