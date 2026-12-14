import mongoose from 'mongoose'
import { DateTime } from '@common-utils'
import type { IToken } from './Token.types'

export const TokenModel = mongoose.model<IToken>(
    'Token',
    new mongoose.Schema<IToken>({
        token: {
            type: String,
            required: true,
        },
        created: {
            type: Date,
            default: Date.now,
        },
    })
        /* A confirmation link lives at most a day, so a week is a ceiling no live token can fall
           under; the sweep is the database's, not a job of ours. */
        .index(
            { created: 1 },
            { expireAfterSeconds: DateTime.Units.Ms.toSec(DateTime.Units.Ms.fromWeek()) },
        ),
)
