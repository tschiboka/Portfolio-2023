import { Option } from '@common-utils'
import { EQUIPMENT_OPTIONS } from '@common-types'
import { MuscleGroupOptions } from '../MuscleGroup'

/** Option `value`s for muscle groups and equipment — the enum sets model and schema both enforce. */
export const ExercisesConstants = {
    muscleGroupValues: Option.getValues(MuscleGroupOptions),
    equipmentValues: Option.getValues(EQUIPMENT_OPTIONS),
}
