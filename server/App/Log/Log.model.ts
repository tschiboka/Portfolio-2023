import mongoose from 'mongoose'
import type { ILog } from './Log.types'

export const LogModel = mongoose.model<ILog>(
    'Logs',
    new mongoose.Schema<ILog>({
        timestamp: String,
        name: String,
        message: String,
        stack: String,
    }),
)
