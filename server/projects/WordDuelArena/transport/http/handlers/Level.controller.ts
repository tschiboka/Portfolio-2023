import { Server, Transformer, isEmpty, ApiMessage } from '@common-utils'
import { TypedRequest } from '@common-types'
import { LevelSchema } from '../validation'
import { LevelRepository } from '../../../infrastructure/persistence/db'
import type { WdaLevel } from '@common-types'
import type {
    GetLevelReq,
    GetLevelRes,
    GetLevelsRes,
    PostLevelReq,
    PostLevelRes,
} from '../../../model'

// The level boundary: the reads and the one validated upsert, through the repository.
export const LevelController = {
    // Every level, its display name taken from its last target word, with its difficulty.
    ListLevels: async (_req: TypedRequest, res: GetLevelsRes) => {
        const levels = await LevelRepository.findAll()
        if (!levels) throw Server.ApiResponder.internalServerError()

        const result = levels.map(
            (level: { name: string; targetWords: string[]; difficulty: number }) => ({
                name: level.name,
                displayName: level.targetWords[level.targetWords.length - 1] || level.name,
                difficulty: level.difficulty,
            }),
        )

        if (isEmpty(result)) throw Server.ApiResponder.notFound('levels')
        return Server.ApiResponder.ok(res, { levels: result })
    },
    // One level by name, shaped for the client.
    GetLevel: async (req: GetLevelReq, res: GetLevelRes) => {
        const { name } = req.params
        const level = await LevelRepository.findByName(name)

        if (!level) throw Server.ApiResponder.notFound('level')
        return Server.ApiResponder.ok(res, Transformer.Api.toApiResource<WdaLevel>(level))
    },
    // Validates a level, then upserts it and answers with the stored one.
    UpsertLevel: async (req: PostLevelReq, res: PostLevelRes) => {
        const level = req.body
        const { error } = LevelSchema.validate(level)

        if (error) throw Server.ApiResponder.badRequest(error)
        const updatedLevel = await LevelRepository.upsert(level)
        return Server.ApiResponder.ok(res, {
            data: { message: ApiMessage.ok(), level: updatedLevel },
        })
    },
}
