import { isDefined } from '../common/utils/Predicate/Predicate.js'
import type { NamedNode } from './role.types.js'

/** The name a statement binds, or its node type where it binds none. */
export const getNameOf = (node: NamedNode): string => {
    const declaration = node.declaration ?? node
    const declared = declaration.declarations?.[0]?.id?.name ?? declaration.id?.name

    return declared ?? declaration.type
}

/** The file name a path ends with, which is the only part a role reads. */
export const getFileNameOf = (path: string): string => {
    const segments = path.split(/[/\\]/)

    return segments[segments.length - 1]
}

/** The feature a role file belongs to, which is the first segment of its name. */
export const getStemOf = (fileName: string): string => fileName.split('.')[0]

/**
 * The last role segment of a name, which decides what the file is: `utils` in `Blog.utils.ts`, and
 * the stem itself where the file carries no role.
 */
export const getLastSegmentOf = (fileName: string): string => {
    const segments = fileName.split('.')
    const role = segments[segments.length - 2]

    return isDefined(role) ? role : segments[0]
}
