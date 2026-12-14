/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { Const } from '@common-ux'
import { isEmpty, isString, isTruthy, ValidationMessage } from '@common-utils'
import { CategoriesConstants } from './Categories.constants'
import { Icons } from './components'
import type { ObjectSchema } from 'yup'
import type { CategoryFormData } from './Categories.types'

const { name, description } = CategoriesConstants.fieldLimits

/**
 * What a category must be: a name, a description, an icon and a colour, under a parent the tree
 * already holds.
 *
 * @param parentOptions - the categories a new one may sit under.
 * @returns the schema the form is bound to.
 */
const schema = (parentOptions: string[]): ObjectSchema<CategoryFormData> =>
    yup.object({
        name: yup.string().required().max(name.max),
        description: yup.string().required().min(description.min).max(description.max),
        hasParent: yup.boolean().required(),
        parent: yup
            .string()
            .test(
                'is-valid-parent',
                ValidationMessage.Invalid('option'),
                (value) => isEmpty(value) || (isString(value) && parentOptions.includes(value)),
            )
            .optional(),
        icon: yup
            .string()
            .required()
            .test('is-valid-icon', ValidationMessage.Invalid('option'), (value) =>
                isTruthy(Icons[value]),
            ),
        color: yup
            .string()
            .required()
            .test('is-valid-color', ValidationMessage.Invalid('option'), (value) =>
                isTruthy(Const.ColorSign[value]),
            ),
    })

export const CategoriesSchema = {
    schema,
    resolver: (parentOptions: string[]) => yupResolver(schema(parentOptions)),
}
