import { Test } from '@shared-components/Screen/tests'
import { ActivityTypePillMocks } from './ActivityTypePill.mocks'
import { ActivityTypeLegend, ActivityTypePill } from '..'

const { summary } = ActivityTypePillMocks

describe('ActivityTypePill', () => {
    it.each(ActivityTypePillMocks.types)(
        'should label and colour a $type pill',
        ({ type, color }) => {
            Test.Screen.Do.render({
                path: '/activity-type-pill',
                children: <ActivityTypePill type={type} />,
            })

            expect(Test.Pill(type).Get.label()).toBe(type)
            expect(Test.Pill(type).Get.color()).toBe(color)
        },
    )

    describe('ActivityTypeLegend', () => {
        it('should show each type with its count when a summary is given', () => {
            const visitLabel = `visit (${summary.visits})`

            Test.Screen.Do.render({
                path: '/activity-type-legend',
                children: <ActivityTypeLegend summary={summary} />,
            })

            expect(Test.Pill(visitLabel).Get.label()).toBe(visitLabel)
        })

        it('should show the bare types when no summary is given', () => {
            Test.Screen.Do.render({
                path: '/activity-type-legend',
                children: <ActivityTypeLegend />,
            })

            expect(Test.Pill('visit').Get.label()).toBe('visit')
        })
    })
})
