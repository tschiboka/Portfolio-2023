import { MockBuilder } from './MockBuilder'
import type { MockBuilderType } from './MockBuilder.types'

/**
 * One fake collection, wrapped so a spec can build a list of entities the way it builds one.
 *
 * @template T - the shape each entity holds.
 * @param state - the entities every copy starts from.
 * @returns the builder: a copy per change, and `build` for the wrapped list.
 * @example
 * MockEntitiesBuilder([{ id: 1 }]).build() // { entities: [{ id: 1 }] }
 */
export const MockEntitiesBuilder = <T>(state: T[]): MockBuilderType<{ entities: T[] }> =>
    MockBuilder({ entities: state })
