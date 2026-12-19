import mongoose from 'mongoose'
import { Transformer, Server, ApiMessage } from '@common-utils'
import { CategoryRepository } from './Category.repository'
import { CategorySchema } from './Category.schema'
import type { CategoryResource, PostCategoryPayload } from '@api/app'
import type { CurrentUser } from '@common-utils/Server/Permissions'
import type { ICategory } from './Category.types'

/** Business logic for categories persistence via the repository, validation via the schema. */
export const CategoryService = {
    /**
     * Lists the requesting user's categories. When `isParent` is set, returns only parent
     * categories; otherwise all the user's categories.
     */
    list: async (user: CurrentUser, isParent: boolean): Promise<CategoryResource[]> => {
        const { _id } = user
        const categories = isParent
            ? await CategoryRepository.findParentsByUser(_id)
            : await CategoryRepository.findByUser(_id)
        return categories.map(Transformer.Api.toApiResource<CategoryResource>)
    },
    /** Creates a category for the requesting user, enforcing uniqueness + parent rules. */
    create: async (user: CurrentUser, input: PostCategoryPayload): Promise<CategoryResource> => {
        const { _id } = user

        const duplicates = await CategoryRepository.findByUserAndName(_id, input.name)
        if (duplicates.length) throw Server.ApiResponder.conflict(ApiMessage.exists('category'))

        const { parentId } = input
        if (parentId) {
            const isValidId = mongoose.Types.ObjectId.isValid(parentId)
            if (!isValidId) throw Server.ApiResponder.badRequest(ApiMessage.invalidId('parent'))

            const parent = await CategoryRepository.findByIdAndUser(parentId, _id)
            if (!parent) throw Server.ApiResponder.notFound('parent')

            if (!parent.isParent)
                throw Server.ApiResponder.badRequest(ApiMessage.invalid('parent category'))
        }

        const { error } = CategorySchema.validate(input)
        if (error) throw Server.ApiResponder.badRequest(error)

        const category = CategoryRepository.create({
            ...input,
            userId: new mongoose.Types.ObjectId(String(_id)),
        } as Partial<ICategory>)
        await CategoryRepository.save(category)
        return Transformer.Api.toApiResource<CategoryResource>(category)
    },
}
