import type { SearchInputOption } from '@common-ux'

/** The value sets the gym's schemas and models validate against. */
export const GymConstants = {
    routineSources: ['user', 'system'] as const,
    exerciseTypes: ['strength', 'cardio', 'flexibility', 'balance', 'mobility'] as const,
    difficultyLevels: ['beginner', 'intermediate', 'advanced'] as const,
    equipmentOptions: [
        { value: 'bodyweight', label: 'Bodyweight' },

        // Free weights
        { value: 'barbell', label: 'Barbell' },
        { value: 'ez_bar', label: 'EZ Bar' },
        { value: 'trap_bar', label: 'Trap Bar' },
        { value: 'dumbbell', label: 'Dumbbell' },
        { value: 'kettlebell', label: 'Kettlebell' },
        { value: 'weight_plate', label: 'Weight Plate' },

        // Machines & cables
        { value: 'cable', label: 'Cable' },
        { value: 'smith_machine', label: 'Smith Machine' },
        { value: 'machine', label: 'Machine' },

        // Benches & racks
        { value: 'bench', label: 'Bench' },
        { value: 'power_rack', label: 'Power Rack' },
        { value: 'squat_rack', label: 'Squat Rack' },

        // Bands & suspension
        { value: 'resistance_band', label: 'Resistance Band' },
        { value: 'mini_band', label: 'Mini Band' },
        { value: 'trx', label: 'TRX' },

        // Pull-up equipment
        { value: 'pull_up_bar', label: 'Pull-Up Bar' },
        { value: 'dip_station', label: 'Dip Station' },

        // Cardio
        { value: 'treadmill', label: 'Treadmill' },
        { value: 'exercise_bike', label: 'Exercise Bike' },
        { value: 'rowing_machine', label: 'Rowing Machine' },
        { value: 'elliptical', label: 'Elliptical' },
        { value: 'stair_climber', label: 'Stair Climber' },
        { value: 'ski_erg', label: 'Ski Erg' },

        // Functional fitness
        { value: 'battle_rope', label: 'Battle Rope' },
        { value: 'medicine_ball', label: 'Medicine Ball' },
        { value: 'slam_ball', label: 'Slam Ball' },
        { value: 'sandbag', label: 'Sandbag' },
        { value: 'plyo_box', label: 'Plyo Box' },
        { value: 'sled', label: 'Sled' },
        { value: 'jump_rope', label: 'Jump Rope' },
        { value: 'stability_ball', label: 'Stability Ball' },

        // Mobility
        { value: 'foam_roller', label: 'Foam Roller' },

        // Steps / platforms
        { value: 'step', label: 'Step' },
    ] as const satisfies readonly SearchInputOption[],
    exerciseSources: ['canonical', 'user'] as const,
}
