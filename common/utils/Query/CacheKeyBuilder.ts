import { isDefined } from '../Predicate'
import type { CacheKey, CacheKeyState } from './QueryKey.types'
import type { Dictionary } from '../Generics'

/**
 * The key a cached answer is filed under, built one part at a time so a spec names the same
 * key the query does.
 *
 * @example
 * new CacheKeyBuilder('users').byId(1).build() // ['users', 1]
 */
export class CacheKeyBuilder {
    private readonly state: CacheKeyState

    constructor(key: string) {
        this.state = { key }
    }

    feature(feature: string): CacheKeyBuilder {
        return Object.assign(new CacheKeyBuilder(this.state.key), {
            state: { ...this.state, feature },
        })
    }

    byId(id?: string | number): CacheKeyBuilder {
        return Object.assign(new CacheKeyBuilder(this.state.key), {
            state: { ...this.state, id },
        })
    }

    byFilters(filters: Dictionary): CacheKeyBuilder {
        return Object.assign(new CacheKeyBuilder(this.state.key), {
            state: { ...this.state, filters },
        })
    }

    build(): CacheKey {
        return [this.state.key, this.state.feature, this.state.id, this.state.filters].filter(
            isDefined,
        )
    }
}
