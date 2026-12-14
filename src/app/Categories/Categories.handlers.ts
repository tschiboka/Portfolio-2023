import type { CategoryFormData, SubmitDeps } from './Categories.types'

/**
 * The category form's one flow: it resolves the chosen parent, then posts the category.
 */
export const CategoriesHandlers = {
    submit:
        ({ parentOptions, postCategory }: SubmitDeps) =>
        async (formData: CategoryFormData): Promise<void> => {
            const parentId = parentOptions.find(({ label }) => label === formData.parent)?.value
            try {
                await postCategory({
                    name: formData.name,
                    description: formData.description,
                    icon: formData.icon,
                    color: formData.color,
                    parentId,
                })
            } catch {
                // The error surfaces via the mutation's error state (SubmitErrorMessage).
            }
        },
}
