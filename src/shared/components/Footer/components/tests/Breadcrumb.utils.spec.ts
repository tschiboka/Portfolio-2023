import { describe, expect, it } from 'vitest'
import { BreadcrumbUtils } from '../Breadcrumb.utils'

describe('getBreadCrumbPath', () => {
    it('should build the path up to the step it is given', () =>
        expect(BreadcrumbUtils.getBreadCrumbPath(['blog', '2023'], 1)).toBe('/blog/2023'))

    it('should build the path of the first step alone', () =>
        expect(BreadcrumbUtils.getBreadCrumbPath(['blog', '2023'], 0)).toBe('/blog'))
})
