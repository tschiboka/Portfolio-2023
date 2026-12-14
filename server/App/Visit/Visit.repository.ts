import { Server } from '@common-utils'
import { VisitModel } from './Visit.model'
import type { IVisit } from './Visit.types'

/** Data-access layer for visits - generic CRUD over the visit model. */
export const VisitRepository = Server.Repository.define<typeof VisitModel, IVisit>(
    VisitModel,
).withQueries({
    countByPath: (path: string) => VisitModel.countDocuments({ path }),
})
