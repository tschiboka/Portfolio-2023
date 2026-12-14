/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { includesAll } from '@common-utils'
import { AccessMap, Guard, GuardCondition, ModeConfig } from './AccessGuard.types'
import type { Nullable } from '@common-utils'

/**
 * Evaluates a single condition against the current access map.
 *
 * @param condition - the capability, feature or predicate the guard names.
 * @param access - what the session grants.
 * @returns `true` where access is denied, so the guard activates.
 */
const isConditionDenied = (condition: GuardCondition, access: AccessMap): boolean => {
    switch (condition.type) {
        case 'capability': {
            const { capabilities = [] } = condition
            return !includesAll(capabilities, access.capabilities)
        }
        case 'feature': {
            const { features = [] } = condition
            return !features.every((f) => access.features[f])
        }
        case 'custom': {
            return !condition.predicate(access)
        }
    }
}

/**
 * Evaluates a guard's `when` clause, or its `unless` clause read the other way round.
 *
 * @param guard - the guard whose clause is read.
 * @param access - what the session grants.
 * @returns `true` where the guard activates.
 */
const isGuardActive = (guard: Guard, access: AccessMap): boolean => {
    if (guard.unless) return !isConditionDenied(guard.unless, access)
    return isConditionDenied(guard.when, access)
}

/**
 * Walks the guards in the order given, and answers the first one that activates.
 *
 * @param guards - the guards to read, most specific first.
 * @param access - what the session grants.
 * @returns the mode the first active guard asks for, or `null` where every guard passes.
 */
const resolveGuards = (guards: Guard[], access: AccessMap): Nullable<ModeConfig> => {
    const active = guards.find((guard) => isGuardActive(guard, access))

    return active?.then ?? null
}

export const AccessGuardUtils = { isConditionDenied, isGuardActive, resolveGuards }
