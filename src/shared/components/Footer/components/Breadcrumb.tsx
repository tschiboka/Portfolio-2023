import { AiFillHome } from 'react-icons/ai'
import { FaEye } from 'react-icons/fa'
import { Paths } from '@common-utils'
import { VisitQueries } from '@shared-queries'
import { Link } from '@common-ux'
import { BreadcrumbUtils } from './Breadcrumb.utils'
import './Breadcrumb.css'

type BreadcrumbProps = {
    path: string
    visitsPreLoaded?: boolean
    visitCount?: number
}

/**
 * The route read as steps, each one a link, with the page's visit count beside it.
 *
 * @param props - the route to split, and the count to show before the first fetch settles.
 * @example
 * <Breadcrumb path="/blog/2023" visitCount={12} />
 */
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
                        to={BreadcrumbUtils.getBreadCrumbPath(breadcrumbPaths, index)}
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
