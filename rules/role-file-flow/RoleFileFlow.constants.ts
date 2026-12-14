import { RoleExportTokenMap } from '../constants.js'
import type { Dictionary } from '../../common/utils/Generics/Generics.types.js'

/** The assertion, as the registrar states it. */
export const Description =
    'A role file reads imports, comments, the declaration that names the role, then exports - nothing else.'

/**
 * The flow every governed role file reads by. `{{shape}}` carries the file's own role, and its
 * props line only where the role is a component, so the report shows that file's shape.
 *
 * The JSDoc needs no line of its own: it is a comment on the body, so it travels with it.
 */
export const AboveMessage =
    '{{shape}}\n\n`{{name}}` sits above `{{expected}}`. Move it to {{homes}}.'

/** A statement appended after the role, where only exports may follow. */
export const BelowMessage =
    '{{shape}}\n\n`{{name}}` sits below `{{expected}}`, where only exports may follow. Move it to {{homes}}.'

/** The sibling roles that take a literal of plain data, most likely first. */
export const DataHomes = ['constants', 'data', 'options', 'config', 'defaults'] as const

/** The sibling roles that take a function. */
export const FunctionHomes = ['utils', 'selectors', 'transformers'] as const

/** The sibling roles that take a style object, or the helper that builds one. */
export const StyleHomes = ['styles', 'selectors'] as const

/** The sibling roles that take a type which is no props type. */
export const TypeHomes = ['types'] as const

/** Not a sibling file: a second component belongs in the folder beside them. */
export const JsxHomes = ['components'] as const

/** The sibling roles a bare call could belong to: a helper, a service call, or a data read. */
export const CallHomes = ['utils', 'service', 'repository'] as const

/**
 * The role a name states it belongs to, built from the roles themselves: every key of
 * `RoleExportTokenMap` answers to its own name, lower-cased, so a role added there needs no edit
 * here. Matching is on the name's ending, so `defaults` and `buildDefaults` both answer `defaults`.
 *
 * `HintExtras` is the part a role's own name cannot state - a plural, or a second word for the same
 * file. `UnhintedRoles` names none, because a spec lives in `tests/` rather than beside the role.
 *
 * A name that states its role is sent to that one file. A name that says nothing is offered the
 * homes its shape could take.
 */
const HintExtras: Dictionary<string> = {
    mock: 'mocks',
    models: 'model',
    repositories: 'repository',
    routers: 'router',
    seeds: 'seed',
    selector: 'selectors',
    services: 'service',
    style: 'styles',
}

/** Roles that name no sibling file. */
export const UnhintedRoles = ['spec'] as const

const RoleNames = Object.keys(RoleExportTokenMap)
    .filter((role) => !UnhintedRoles.some((unhinted) => unhinted === role))
    .reduce<Dictionary<string>>((hints, role) => ({ ...hints, [role.toLowerCase()]: role }), {})

export const RoleHints: Dictionary<string> = { ...RoleNames, ...HintExtras }

/**
 * The roles this rule leaves alone, and why. Matching is on every segment of a role chain, so the
 * single entry `spec` leaves `spec.utils` and `queries.spec.utils` alone as well.
 *
 * Every other role in `RoleExportTokenMap` is governed, and so is the primary component, through
 * its own stem rather than through a role segment - so a role added to that map is checked from the
 * moment it exists, rather than escaping quietly.
 *
 * | role | why it is left alone |
 * | --- | --- |
 * | `config` | a config groups the values it names, the way utils does |
 * | `utils`, `selectors`, `hooks`, `transformers`, `storage` | the file *is* its helpers and the umbrella reads them, so hoisting would be a TDZ error |
 * | `schema` | `schema` and `resolver` are the members; `resolver-in-schema` owns it |
 * | `queries` | `queries-export-shape` owns the shape |
 * | `spec`, `mocks`, `harness`, `mockHandlers` | each is a deliberate helper bag; a spec is a test contract with many exports |
 *
 * The roles with no entry in the map at all - `types`, `data`, `demos`, `generated`, `business` -
 * never reach this rule, because `getExpectationFor` answers `null` for them.
 */
export const ExemptRoles = [
    'config',
    'harness',
    'hooks',
    'mockHandlers',
    'mocks',
    'queries',
    'schema',
    'selectors',
    'spec',
    'storage',
    'transformers',
    'utils',
] as const
