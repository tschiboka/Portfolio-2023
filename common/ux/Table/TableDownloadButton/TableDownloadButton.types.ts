import type { Dictionary } from '@common-utils'
import type { TableDownload } from '../Table.types'

export type TableDownloadButtonProps<TData extends Dictionary> = {
    download: TableDownload<TData>
    data: TData[]
}
