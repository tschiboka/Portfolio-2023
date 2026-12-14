import mongoose from 'mongoose'
import { XmasConstants } from './Xmas.constants'
import type { IXmasMessage } from './Xmas.types'

export const XmasModel = {
    Message: mongoose.model<IXmasMessage>(
        'XmasMessage',
        new mongoose.Schema<IXmasMessage>(
            {
                name: {
                    type: String,
                    required: true,
                    minLength: XmasConstants.fieldLimits.name.min,
                    maxLength: XmasConstants.fieldLimits.name.max,
                    trim: true,
                },
                message: {
                    type: String,
                    required: true,
                    minLength: XmasConstants.fieldLimits.message.min,
                    maxLength: XmasConstants.fieldLimits.message.max,
                    trim: true,
                },
                isRead: {
                    type: Boolean,
                    default: false,
                },
                userId: {
                    type: mongoose.Schema.Types.ObjectId,
                    required: true,
                    ref: 'User',
                },
            },
            { timestamps: true },
        ),
    ),
    Candle: mongoose.model(
        'XmasCandle',
        new mongoose.Schema({
            candle1: { type: Boolean, default: false },
            candle2: { type: Boolean, default: false },
            candle3: { type: Boolean, default: false },
            candle4: { type: Boolean, default: false },
        }),
    ),
}
