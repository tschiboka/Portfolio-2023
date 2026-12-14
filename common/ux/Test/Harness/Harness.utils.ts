import { isDefined, isRegExp, isString, isUndefined } from '@common-utils'
import { Accessor } from '../Accessor'
import type { Matcher } from '@testing-library/react'
import type { Dictionary, Nullable } from '@common-utils'
import type { ElementRecipe } from './Harness.types'
import type { Scope } from '../Accessor'

/** The `All` member of each query family, so one path serves every kind and `index` always applies. */
const QueryFamilies: Dictionary<string> = {
    role: 'AllByRole',
    label: 'AllByLabelText',
    text: 'AllByText',
    placeholder: 'AllByPlaceholderText',
    altText: 'AllByAltText',
    title: 'AllByTitle',
    displayValue: 'AllByDisplayValue',
    testId: 'AllByTestId',
}

/**
 * The recipe's options with the unset ones dropped, so a query reads only what was asked.
 *
 * @param options - the recipe's options, set and unset alike.
 * @returns the ones that were set.
 */
const getOptions = (options: Dictionary<unknown>): Dictionary<unknown> =>
    Object.fromEntries(Object.entries(options).filter(([, value]) => isDefined(value)))

/**
 * The kind a recipe names, which is its only member belonging to `QueryFamilies`.
 *
 * @param recipe - the recipe an element was declared by.
 * @param context - what the harness was asking for, named in the error.
 * @returns the query family the recipe names.
 * @throws when the recipe names no kind at all.
 */
const getFamily = (recipe: ElementRecipe, context: string): string => {
    const family = Object.keys(QueryFamilies).find((candidate) => candidate in recipe)
    if (!family) throw Accessor.Errors.notFound(context, 'a recipe kind')
    return family
}

/**
 * The arguments the RTL query takes, built from the recipe.
 *
 * @param recipe - the recipe an element was declared by.
 * @param family - the query family the recipe names.
 * @returns the arguments the family is called with.
 */
const getArguments = (recipe: ElementRecipe, family: string): unknown[] =>
    'role' in recipe
        ? [recipe.role, getOptions({ name: recipe.name })]
        : [(recipe as unknown as Dictionary<unknown>)[family]]

/**
 * How a recipe reads in a report.
 *
 * @param recipe - the recipe an element was declared by.
 * @returns one `key=value` per member it names.
 */
const describeRecipe = (recipe: ElementRecipe): string =>
    Object.entries(recipe)
        .map(([key, value]) => `${key}=${String(value)}`)
        .join(' ')

/**
 * The matches RTL answers for one recipe in one mode.
 *
 * @param scope - what the query is run against.
 * @param recipe - the recipe an element was declared by.
 * @param mode - which family to ask, so `get` throws and `query` does not.
 * @returns whatever the family answered, unread.
 */
const getMatches = (
    scope: Scope,
    recipe: ElementRecipe,
    mode: 'get' | 'query' | 'find',
): unknown => {
    const family = getFamily(recipe, 'Harness')
    const method = `${mode}${QueryFamilies[family] ?? family}`
    const run = (scope as unknown as Dictionary<(...args: unknown[]) => unknown>)[method]
    return run?.(...getArguments(recipe, family))
}

/**
 * One match out of several, chosen by the index the recipe names.
 *
 * @param matches - what the query answered.
 * @param recipe - the recipe an element was declared by.
 * @param context - what the harness was asking for, named in the error.
 * @returns the match, or `null` where none was made.
 * @throws when the recipe names no index and more than one match stands.
 */
const pick = (
    matches: HTMLElement[],
    recipe: ElementRecipe,
    context: string,
): Nullable<HTMLElement> => {
    if (isUndefined(recipe.index) && matches.length > 1)
        throw Accessor.Errors.multiple(context, describeRecipe(recipe))
    return matches[recipe.index ?? 0] ?? null
}

/**
 * Whether a match carries the text the recipe asks for.
 *
 * @param element - the matched element.
 * @param hasText - the string or expression the recipe narrows by.
 * @returns whether its text answers.
 */
const matchesText = (element: HTMLElement, hasText: Matcher): boolean => {
    const content = element.textContent ?? ''
    if (isString(hasText)) return content.includes(hasText)
    return isRegExp(hasText) ? hasText.test(content) : content.includes(String(hasText))
}

/**
 * The matches whose text answers, narrowed before the index picks one.
 *
 * @param matches - what the query answered.
 * @param recipe - the recipe an element was declared by.
 * @returns the matches that answer, or all of them where none was asked for.
 */
const keepMatching = (matches: HTMLElement[], recipe: ElementRecipe): HTMLElement[] => {
    const { hasText } = recipe
    return isDefined(hasText) ? matches.filter((element) => matchesText(element, hasText)) : matches
}

export const HarnessUtils = {
    query: (
        scope: Scope,
        recipe: ElementRecipe,
        mode: 'get' | 'query',
        context: string,
    ): Nullable<HTMLElement> => {
        // The list family searches without throwing, so the harness owns the wording of an absence.
        const matches = keepMatching(getMatches(scope, recipe, 'query') as HTMLElement[], recipe)
        const match = pick(matches, recipe, context)
        if (match) return match
        if (mode === 'query') return null
        throw Accessor.Errors.notFound(context, describeRecipe(recipe))
    },
    queryAll: (scope: Scope, recipe: ElementRecipe): HTMLElement[] =>
        keepMatching(getMatches(scope, recipe, 'query') as HTMLElement[], recipe),
    find: async (scope: Scope, recipe: ElementRecipe, context: string): Promise<HTMLElement> => {
        let found: HTMLElement[]
        try {
            found = (await getMatches(scope, recipe, 'find')) as HTMLElement[]
        } catch {
            found = []
        }
        const match = pick(keepMatching(found, recipe), recipe, context)
        if (match) return match
        throw Accessor.Errors.notFound(context, describeRecipe(recipe))
    },
    findAll: async (scope: Scope, recipe: ElementRecipe): Promise<HTMLElement[]> =>
        keepMatching((await getMatches(scope, recipe, 'find')) as HTMLElement[], recipe),
}
