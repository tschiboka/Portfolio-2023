import { AiFillHome } from 'react-icons/ai'
import { FaEye } from 'react-icons/fa'
import { Paths } from '@common-utils'
import { VisitQueries } from '@shared-queries'
import { Link } from '@common-ux'
import './Breadcrumb.css'

const getBreadCrumbPath = (breadcrumbs: string[], index: number) =>
    '/' + breadcrumbs.filter((_, i) => i <= index).join('/')

type BreadcrumbProps = {
    path: string
    visitsPreLoaded?: boolean
    visitCount?: number
}

export const Breadcrumb = ({ path, visitsPreLoaded, visitCount }: BreadcrumbProps) => {
    const { data: visitsData } = VisitQueries.useGet(path)
    const visits = visitsPreLoaded ? (visitCount ?? 0) : (visitsData?.visits ?? 0)
    const noLeadingSlash = path.replace('/', '')
    const breadcrumbPaths = noLeadingSlash.split('/')

    return (
        <div className="Breadcrumb">
            <Link to={Paths.Client.Portfolio.Home} className="Breadcrumb__icon" title="Home">
                <AiFillHome className="Breadcrumb__icon--house" />
            </Link>
            <span>
                {breadcrumbPaths.map((breadcrumb, index) => (
                    <Link
                        to={getBreadCrumbPath(breadcrumbPaths, index)}
                        key={breadcrumb}
                        className="Breadcrumb__path"
                    >
                        /{breadcrumb}
                    </Link>
                ))}
            </span>
            <FaEye className="Breadcrumb__icon" />
            <span className="Breadcrumb__visits">{visits || '-'}</span>
        </div>
    )
}
