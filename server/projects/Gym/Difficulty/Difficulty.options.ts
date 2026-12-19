/* eslint-disable standards/matching-spec -- TODO [0013] check the convention */
import type { DifficultyLevel } from '@api/projects'
import type { SearchInputOption } from '@common-ux/Form/SearchInput.types'

export const DifficultyOptions: SearchInputOption<DifficultyLevel>[] = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
]
