import mongoose from 'mongoose'
import { VisitConstants } from './Visit.constants'
import type { IVisit } from './Visit.types'

export const VisitModel = mongoose.model<IVisit>(
    'Visit',
    new mongoose.Schema<IVisit>({
        path: {
            type: String,
            required: true,
            lowercase: true,
            maxlength: VisitConstants.fieldLimits.path.max,
            trim: true,
        },
        visitDate: {
            type: Date,
            default: Date.now,
        },
    }),
)
