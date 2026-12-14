import type { TableColumns } from '@common-ux'
import type { Skill } from './HireIntro.types'

export const HireIntroColumns: TableColumns<Skill> = [
    { header: 'Area', accessor: 'area' },
    { header: 'Technology', accessor: 'technology' },
    { header: 'Focus', accessor: 'focus' },
]
