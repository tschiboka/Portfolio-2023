import { Option } from '@common-utils'
import { GymConstants } from '../Gym.constants'
import { MuscleGroupOptions } from '../MuscleGroup'

/** Option `value`s for muscle groups and equipment — the enum sets model and schema both enforce. */
export const ExercisesConstants = {
    muscleGroupValues: Option.getValues(MuscleGroupOptions),
    equipmentValues: Option.getValues(GymConstants.equipmentOptions),
}
