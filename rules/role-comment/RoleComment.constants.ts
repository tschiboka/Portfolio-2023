import type { CommentRule } from './RoleComment.types.js'
import type { Dictionary } from '../../common/utils/Generics/Generics.types.js'

/** The assertion, as the registrar states it. */
export const Description =
    'A role file carries the comment its role expects — of the right kind, with the tags its declarations demand — above the declaration that names it or above each declaration it holds, and every other comment attaches to a declaration or an export.'

/** The role carries no comment, and the table does not allow it to be left out. */
export const MissingMessage =
    '`{{expected}}` carries no comment. A {{kind}} comment above it must say {{says}}.'

/** The role carries a comment, but not of the kind it expects. */
export const WrongKindMessage =
    '`{{expected}}` carries the wrong kind of comment. A {{kind}} comment above it must say {{says}}.'

/** The role carries a comment, but a blank line separates the two. */
export const DetachedMessage =
    'The comment above `{{expected}}` is separated from it by a blank line. Attach it, or drop it.'

/** A comment in the file attaches to nothing: it belongs to no declaration and no export. */
export const StrayMessage =
    'This comment sits in a role file but above no declaration. A comment here belongs directly above a declaration or an export, never between imports or after the last statement.'

/** A parameter the jsdoc does not name. */
export const ParamMessage =
    '`{{expected}}` takes `{{name}}`, so its jsdoc must carry `@param {{name}} - what it is`.'

/** A value comes back, and the jsdoc says nothing about it. */
export const ReturnsMessage =
    '`{{expected}}` gives a value back, so its jsdoc must carry `@returns`.'

/** A component's jsdoc shows one use. */
export const ExampleMessage =
    '`{{expected}}` is a component, so its jsdoc must carry an `@example` line.'

/** A generic declares type parameters the jsdoc does not name. */
export const TemplateMessage =
    '`{{expected}}` declares a type parameter, so its jsdoc must carry `@template`.'

/** The body throws, and the jsdoc does not say so. */
export const ThrowsMessage = '`{{expected}}` throws, so its jsdoc must carry `@throws`.'

/** A context carries a default the jsdoc does not state. */
export const DefaultMessage =
    '`{{expected}}` carries a default, so its jsdoc must state it with `@default`.'

/** The export a members role names carries a comment of its own. */
export const ExportMessage =
    '`{{expected}}` is the export the role names, and it carries no comment of its own — the comments sit above each declaration it groups.'

/** Comments that configure the tools rather than describe the code, and are exempt from placement. */
export const DirectivePattern = /^\s*(eslint|@ts-|tslint|prettier)/

/** The files the role map leaves out, which the table still decides. */
export const ExtraCommentRoles = ['primary', 'types', 'data', 'demos', 'generated'] as const

/**
 * Every role, what its comment must say, whether it may be left out, which kind it takes, and where
 * it sits. Kept alphabetical, so a row can be found by reading. The guard in
 * `tests/RoleComment.utils.spec.ts` fails when this table and `RoleExportTokenMap` disagree, so a
 * role added there must be decided here.
 *
 * A chain carrying `spec` is left alone before this table is read, so the `spec` row serves the
 * guard alone.
 *
 * `placement` of `role` means one comment above the declaration that names the role; `members`
 * means one above each declaration the file holds, the export that groups them aside; `none` means
 * the rule leaves the file alone.
 *
 * `kind` of `jsdoc` also decides tags, through `getTagsOfRole`: a component asks for its props and
 * an example, a context for its default, and every other jsdoc role for its parameters and returns.
 */
export const RoleComments: Dictionary<CommentRule> = {
    actions: { says: 'what the row actions do', optional: true, kind: 'simple', placement: 'role' },
    accessor: {
        says: 'the element it reaches, and what it drives',
        optional: false,
        kind: 'simple',
        placement: 'role',
    },
    auth: { says: 'who it lets through', optional: true, kind: 'jsdoc', placement: 'role' },
    code: {
        says: 'the source strings it holds',
        optional: true,
        kind: 'simple',
        placement: 'role',
    },
    columns: { says: 'the columns it declares', optional: true, kind: 'simple', placement: 'role' },
    config: { says: 'what the config tunes', optional: true, kind: 'simple', placement: 'members' },
    constants: {
        says: 'the group of values',
        optional: true,
        kind: 'jsdoc',
        placement: 'members',
    },
    context: {
        says: 'what the context carries, and its default',
        optional: false,
        kind: 'jsdoc',
        placement: 'role',
    },
    controller: {
        says: 'the boundary it coordinates',
        optional: false,
        kind: 'simple',
        placement: 'members',
    },
    data: { says: 'the content it holds', optional: true, kind: 'simple', placement: 'members' },
    defaults: {
        says: 'the starting values it sets',
        optional: true,
        kind: 'jsdoc',
        placement: 'role',
    },
    demos: {
        says: 'nothing - one export per item',
        optional: true,
        kind: 'none',
        placement: 'none',
    },
    errors: { says: 'the failures it names', optional: false, kind: 'jsdoc', placement: 'role' },
    filters: { says: 'the filters it offers', optional: true, kind: 'simple', placement: 'role' },
    generated: {
        says: 'nothing - the generator decides',
        optional: true,
        kind: 'none',
        placement: 'none',
    },
    handlers: {
        says: 'the flow each handler orchestrates',
        optional: true,
        kind: 'jsdoc',
        placement: 'role',
    },
    harness: {
        says: 'what it mounts, and the flows it offers',
        optional: false,
        kind: 'jsdoc',
        placement: 'members',
    },
    hooks: { says: 'what each hook wraps', optional: false, kind: 'jsdoc', placement: 'members' },
    middleware: {
        says: 'what it does to the request before the route',
        optional: true,
        kind: 'jsdoc',
        placement: 'role',
    },
    mockHandlers: {
        says: 'the endpoints the handlers stand for',
        optional: true,
        kind: 'jsdoc',
        placement: 'members',
    },
    mocks: {
        says: 'what the fixtures stand for',
        optional: true,
        kind: 'jsdoc',
        placement: 'members',
    },
    model: {
        says: 'the document shape, and its constraints',
        optional: true,
        kind: 'jsdoc',
        placement: 'role',
    },
    options: { says: 'the choices it offers', optional: true, kind: 'simple', placement: 'role' },
    permissions: {
        says: 'what a capability allows',
        optional: true,
        kind: 'jsdoc',
        placement: 'role',
    },
    primary: {
        says: 'what the screen or component is for',
        optional: false,
        kind: 'jsdoc',
        placement: 'role',
    },
    provider: {
        says: 'what state it holds, and who reads it',
        optional: false,
        kind: 'jsdoc',
        placement: 'role',
    },
    queries: {
        says: 'what each hook fetches or mutates',
        optional: false,
        kind: 'jsdoc',
        placement: 'members',
    },
    reducer: { says: 'the transition it owns', optional: false, kind: 'jsdoc', placement: 'role' },
    repository: {
        says: 'the collection it reads and writes',
        optional: true,
        kind: 'jsdoc',
        placement: 'role',
    },
    router: {
        says: 'the endpoints it mounts, and their guards',
        optional: true,
        kind: 'jsdoc',
        placement: 'role',
    },
    routes: { says: 'the paths it holds', optional: false, kind: 'jsdoc', placement: 'role' },
    schema: {
        says: 'what is validated, and why',
        optional: true,
        kind: 'jsdoc',
        placement: 'members',
    },
    seed: { says: 'what it seeds', optional: true, kind: 'jsdoc', placement: 'role' },
    selectors: {
        says: 'what it derives for the render',
        optional: false,
        kind: 'jsdoc',
        placement: 'members',
    },
    service: { says: 'the behaviour it owns', optional: true, kind: 'jsdoc', placement: 'role' },
    spec: {
        says: 'nothing - the test name documents it',
        optional: true,
        kind: 'none',
        placement: 'none',
    },
    states: {
        says: 'the states and their transitions',
        optional: false,
        kind: 'jsdoc',
        placement: 'role',
    },
    storage: {
        says: 'the keys and shape it persists',
        optional: false,
        kind: 'jsdoc',
        placement: 'members',
    },
    styles: { says: 'the style set it defines', optional: true, kind: 'jsdoc', placement: 'role' },
    transformers: {
        says: 'the shape it maps from, and to',
        optional: false,
        kind: 'jsdoc',
        placement: 'members',
    },
    types: {
        says: 'nothing - each type documents itself',
        optional: true,
        kind: 'none',
        placement: 'none',
    },
    utils: {
        says: 'what each helper is for',
        optional: false,
        kind: 'jsdoc',
        placement: 'members',
    },
}
