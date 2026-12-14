import type { Nullable, Optional } from '../common/utils/Generics/Generics.types.js'

/** The parts of a statement a name is read from. */
export type NamedNode = {
    type: string
    id?: Optional<{ name?: Optional<string> }>
    declaration?: Optional<Nullable<NamedNode>>
    declarations?: Optional<{ id?: Optional<{ name?: Optional<string> }> }[]>
}
