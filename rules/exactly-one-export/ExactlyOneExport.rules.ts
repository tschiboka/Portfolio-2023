import { basename } from 'node:path'
import { SingleExportRoles } from '../constants.js'
import { getLastSegmentOf, getStemOf } from '../role.js'
import { isDefined, isNonEmpty, isNull } from '../../common/utils/Predicate/Predicate.js'
import type { Rule } from 'eslint'
import type { Nullable } from '../../common/utils/Generics/Generics.types.js'

export const ErrorMessage = 'A role file must export exactly one thing.'

export const getMessageFor = (role: string, count: number) =>
    [
        `A file with the role ${role} must export exactly one thing.`,
        `Got ${count}, expected 1.`,
    ].join('\n')

/** A feature file is PascalCase, so a primary file is the one named for its folder in that style. */
const isFeatureName = (name: string): boolean => /^[A-Z]/.test(name)

/**
 * The role a file is governed by, or `null` where no role governs it. A file named after its folder
 * carries no role segment and is still a role file — the primary one — so it is read by its stem.
 */
const getGovernedRoleOf = (fileName: string): Nullable<string> => {
    const lastSegment = getLastSegmentOf(fileName)
    const isPrimary = lastSegment === getStemOf(fileName)
    if (isPrimary) return isFeatureName(lastSegment) ? lastSegment : null

    return SingleExportRoles.includes(lastSegment) ? lastSegment : null
}

/**
 * True where one of the file's exports is named for the file itself — `RequestBuilder` in
 * `RequestBuilder.ts`, `BlogUtils` in `Blog.utils.ts`. A file that names a subject of its own
 * answers for that subject alone; a file that names none is a bag of functions, and a bag may hold
 * as many as it likes.
 */
const isSelfNamed = (stem: string, names: string[]): boolean =>
    names.some((name) => name === stem || name.startsWith(stem))

const Eslint = {
    ExactlyOneExport9: {
        meta: {
            type: 'layout',
            docs: { description: ErrorMessage },
        },
        create(context) {
            const fileName = basename(context.filename)
            const stem = getStemOf(fileName)
            const role = getGovernedRoleOf(fileName)
            if (isNull(role)) return {}

            const isPrimary = role === stem
            const names: string[] = []
            let count = 0

            const record = (specifiers: { exported?: { name?: string; value?: string } }[]) =>
                specifiers.forEach((specifier) => {
                    const name = specifier.exported?.name ?? specifier.exported?.value
                    if (isDefined(name)) names.push(name)
                })

            return {
                'Program:exit'() {
                    // A primary that names no subject is a bag of functions, not a role file.
                    if (isPrimary && !isSelfNamed(stem, names)) return
                    if (count === 1) return

                    context.report({
                        message: getMessageFor(role, count),
                        loc: { line: 1, column: 0 },
                    })
                },
                ExportAllDeclaration(node) {
                    if (node.exported) count += 1
                },
                ExportDefaultDeclaration() {
                    count += 1
                    names.push('default')
                },
                ExportNamedDeclaration(node) {
                    const { declaration, specifiers } = node

                    if (isNonEmpty(specifiers)) {
                        count += specifiers.length
                        record(specifiers as { exported?: { name?: string; value?: string } }[])

                        return
                    }

                    if (!declaration) return

                    if (declaration.type === 'VariableDeclaration') {
                        count += declaration.declarations.length
                        declaration.declarations.forEach((item) => {
                            const bound = item.id as unknown as { name?: string }
                            if (isDefined(bound.name)) names.push(bound.name)
                        })

                        return
                    }

                    count += 1
                    const bound = declaration.id as unknown as Nullable<{ name?: string }>
                    if (isDefined(bound?.name)) names.push(bound.name)
                },
            }
        },
    } satisfies Rule.RuleModule,
}

export const Rules = { Eslint }
