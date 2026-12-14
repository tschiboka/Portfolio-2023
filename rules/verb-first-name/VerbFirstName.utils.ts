import {
    ConversionPrefixes,
    ExemptNames,
    HandlerMarkers,
    Verbs,
} from './VerbFirstName.constants.js'
import { isNullish } from '../../common/utils/Predicate/Predicate.js'
import type { DeclarationLike, OwnerLike, PropertyLike } from './VerbFirstName.types.js'
import type { Nullable } from '../../common/utils/Generics/Generics.types.js'

/** Every opening a function name may take: the verbs, the prefixes and the markers. */
const Openings: readonly string[] = [...Verbs, ...ConversionPrefixes, ...HandlerMarkers]

/** `visits` loses one letter to reach `visit`; `matches` loses both letters of `es`. */
const PluralSuffixLength = 1
const EsSuffixLength = 2

/** True where a declarator binds a function - an arrow, or the `function` keyword. */
export const startsAFunction = (node: DeclarationLike): boolean =>
    node.init?.type === 'ArrowFunctionExpression' || node.init?.type === 'FunctionExpression'

/**
 * A property read as a declarator, so a keyed function answers to the same checks as a bound one.
 *
 * A getter or setter names the property rather than a function, and a computed key binds no name,
 * so both arrive with no `id` and the name check refuses them.
 */
export const toDeclaration = (node: PropertyLike): DeclarationLike => ({
    id: node.kind === 'init' && node.computed !== true ? node.key : undefined,
    init: node.value,
})

/** True where a name is PascalCase, which marks a component, a namespace or a type - shapes this rule does not own. */
export const isPascalCase = (name: string): boolean =>
    name.charAt(0) === name.charAt(0).toUpperCase()

/** The owners that name an object: a member, a class, or the binding that holds it. */
const OwnerTypes = [
    'ClassDeclaration',
    'ClassExpression',
    'MethodDefinition',
    'Property',
    'PropertyDefinition',
    'VariableDeclarator',
] as const

/** True where an owner carries a PascalCase name, so its object reads as `ApiMessage.ok`. */
const ownsPascalName = (node: OwnerLike): boolean => {
    if (!OwnerTypes.some((type) => type === node.type)) return false
    if (node.computed === true) return false

    const name = node.key?.name ?? node.id?.name ?? ''
    return name !== '' && isPascalCase(name)
}

/** True where a node sits inside a PascalCase owner, whose path already names every key it holds. */
export const isUnderPascalOwner = (node: OwnerLike): boolean => {
    const parent = node.parent
    if (isNullish(parent)) return false
    if (ownsPascalName(parent)) return true

    return isUnderPascalOwner(parent)
}

/**
 * The first word of a camelCase name, which is the part a naming rule asks about.
 *
 * @example
 * getFirstWord('buildLoginPath') // 'build'
 * getFirstWord('getURL')         // 'get'
 */
export const getFirstWord = (name: string): string => {
    const boundary = [...name].findIndex(
        (character, index) => index > 0 && character === character.toUpperCase(),
    )

    return (boundary === -1 ? name : name.slice(0, boundary)).toLowerCase()
}

/** The word, and the stems a plural folds to: `visits` → `visit`, `matches` → `match`. */
const getStems = (word: string): string[] =>
    word.endsWith('s')
        ? [word, word.slice(0, -PluralSuffixLength), word.slice(0, -EsSuffixLength)]
        : [word]

/**
 * True where a name opens correctly: an exempt whole name, a verb, its plural, a conversion prefix
 * or a marker.
 *
 * The plural is built in, so `startsAFunction`, `opensWithVerb` and `matchesText` need no entry.
 * A word ending in `es` folds twice, because `matches` loses `es` to reach `match`. An exemption is
 * matched whole, so `login` passes where `loginPath` does not.
 *
 * @example
 * opensWithVerb('matchesText')  // true — `matches`, the plural of `match`
 * opensWithVerb('statesEqual')  // false — `state` is no verb
 */
export const opensWithVerb = (name: string): boolean =>
    ExemptNames.some((exempt) => exempt === name) ||
    getStems(getFirstWord(name)).some((stem) => Openings.includes(stem))

/**
 * The name a declarator binds, or `null` where it binds a pattern rather than a name.
 *
 * A destructured declaration - `const { a } = …` - binds several names and none of them belongs to
 * this rule, so it is left alone rather than guessed at.
 */
export const getName = (node: DeclarationLike): Nullable<string> => {
    if (isNullish(node.id)) return null
    return node.id.type === 'Identifier' ? (node.id.name ?? null) : null
}
