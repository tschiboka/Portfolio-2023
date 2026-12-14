import { MessageArguments, MessageProperty } from './ValidationMessageSource.constants.js'
import { isString, isUndefined } from '../../common/utils/Predicate/Predicate.js'
import type { CalleeLike, PropertyLike, ValueLike } from './ValidationMessageSource.types.js'
import type { Nullable, Optional } from '../../common/utils/Generics/Generics.types.js'

/**
 * Reads the method a call is made on — `min` from `yup.string().min(8)` — or `null` where the
 * callee is no named member. A computed key cannot be read, so it is left alone.
 *
 * @example
 * getMethodName(calleeOf('yup.string().min(8)')) // 'min'
 * getMethodName(calleeOf('build(name)')) // null
 */
export const getMethodName = (callee: CalleeLike): Nullable<string> => {
    if (callee.type !== 'MemberExpression') return null
    if (callee.computed === true) return null
    if (callee.property?.type !== 'Identifier') return null

    return callee.property.name ?? null
}

/**
 * The argument index a named method carries its message in, or `null` where it carries none.
 *
 * @example
 * getMessageArgument('min') // 1
 * getMessageArgument('shape') // null
 */
export const getMessageArgument = (method: string): Nullable<number> => {
    const index = MessageArguments[method]

    return Number.isInteger(index) ? index : null
}

/**
 * Answers whether the value is a message written out rather than built: any string literal, or any
 * template carrying text of its own. A template of nothing but substitutions carries no wording,
 * so it is left alone.
 *
 * @example
 * isStringLiteral(literalOf("'Name is required'")) // true
 * isStringLiteral(literalOf('`Name is ${verb}`')) // true
 * isStringLiteral(literalOf('`${verb}`')) // false
 */
export const isStringLiteral = (value: Optional<ValueLike>): boolean => {
    if (isUndefined(value)) return false
    if (value.type === 'Literal') return isString(value.value)
    if (value.type !== 'TemplateLiteral') return false

    return (value.quasis ?? []).some((quasi) => (quasi.value?.cooked ?? '').trim() !== '')
}

/**
 * Answers whether the property is the `message` a yup options object carries, written either as
 * a bare key or as a quoted one.
 */
export const isMessageProperty = (property: PropertyLike): boolean => {
    if (property.computed === true) return false
    if (property.key?.type === 'Identifier') return property.key.name === MessageProperty

    return property.key?.type === 'Literal' && property.key.value === MessageProperty
}
