export type PathBreakdownItem = {
    path: string
    count: number
}

export type SectionData = {
    today: PathBreakdownItem[]
    total: PathBreakdownItem[]
    todayCount: number
    totalCount: number
}

export type Breakdown = {
    visits: SectionData
    likes: SectionData
}

export type BreakdownAggregate = {
    _id: string
    visits: number
    likes: number
}
