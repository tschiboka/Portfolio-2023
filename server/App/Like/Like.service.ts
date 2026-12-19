import { Server, DateTime } from '@common-utils'
import { LikeSchema } from './Like.schema'
import { LikeRepository } from './Like.repository'
import { BreakdownModel } from '../Breakdown'
import type { LikeCount, LikeSummary, PostLikeResponse } from '@api/app'
import type { Dictionary } from '@common-utils'
import type { LikeInput } from './Like.types'

/** Business logic for likes - persistence via the repository, validation via the schema. */
export const LikeService = {
    /** Returns likes grouped by path. */
    summary: async (): Promise<LikeSummary> => {
        const likes = await LikeRepository.find()
        const likesByPath = likes.reduce<Dictionary<number>>((grouped, like) => {
            grouped[like.path] = (grouped[like.path] ?? 0) + 1
            return grouped
        }, {})
        return { likes: likesByPath }
    },
    /** Returns the number of likes recorded for a single path. */
    countByPath: async (path: string): Promise<LikeCount> => {
        const likes = await LikeRepository.countByPath(path)
        return { likes }
    },
    /** Records a like and upserts the daily aggregate for fast breakdown queries. */
    create: async (input: LikeInput): Promise<PostLikeResponse> => {
        const { error } = LikeSchema.validate(input)
        if (error) throw Server.ApiResponder.badRequest(error)

        const like = LikeRepository.create(input)
        await LikeRepository.save(like)

        const today = DateTime.Format.to('ApiDate', new Date()) ?? ''
        await BreakdownModel.updateOne(
            { date: today, path: input.path },
            { $inc: { likes: 1 } },
            { upsert: true },
        )

        return { like: { path: input.path, likeDate: DateTime.Format.toIso(like.likeDate) } }
    },
}
