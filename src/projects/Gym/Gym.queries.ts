import { AxiosError } from 'axios'
import { useQuery } from '@tanstack/react-query'
import { ErrorResponse, Query } from '@common-utils'
import { Session } from '@shared-context'
import type {
    GetGymDifficultyOptionsResponse,
    GetGymEquipmentOptionsResponse,
    GetGymExercisesResponse,
    GetGymMuscleGroupOptionsResponse,
    GetGymUserRoutinesResponse,
} from '@api/projects'

/**
 * The routines the reader has built.
 *
 * @returns the query that fetches them.
 */
const useGetGymUserRoutines = () => {
    const token = Session.useContext().session?.token
    const request = new Query.RequestBuilder('Gym', 'Projects')
        .setSubpath('/routines')
        .withAuthToken(token)
        .build()

    return useQuery<GetGymUserRoutinesResponse, AxiosError<ErrorResponse>>({
        queryKey: Query.QueryKey.GymRoutines.build(),
        queryFn: async () => request.get<GetGymUserRoutinesResponse>().then(Query.extractAxiosData),
    })
}

/**
 * Every exercise a routine can be built from.
 *
 * @returns the query that fetches them.
 */
const useGetGymExercises = () => {
    const token = Session.useContext().session?.token

    const request = new Query.RequestBuilder('Gym', 'Projects')
        .setSubpath('/exercises')
        .withAuthToken(token)
        .build()

    return useQuery<GetGymExercisesResponse, AxiosError<ErrorResponse>>({
        queryKey: Query.QueryKey.GymExercises.build(),
        queryFn: async () => request.get<GetGymExercisesResponse>().then(Query.extractAxiosData),
    })
}

/**
 * The difficulty levels an exercise can be given.
 *
 * @returns the query that fetches them.
 */
const useGetGymDifficultyOptions = () => {
    const request = new Query.RequestBuilder('Gym', 'Projects').setSubpath('/difficulty').build()

    return useQuery<GetGymDifficultyOptionsResponse, AxiosError<ErrorResponse>>({
        queryKey: Query.QueryKey.GymOptions.feature('difficulty').build(),
        queryFn: async () =>
            request.get<GetGymDifficultyOptionsResponse>().then(Query.extractAxiosData),
    })
}

/**
 * The equipment an exercise can be done with.
 *
 * @returns the query that fetches it.
 */
const useGetGymEquipmentOptions = () => {
    const request = new Query.RequestBuilder('Gym', 'Projects').setSubpath('/equipment').build()

    return useQuery<GetGymEquipmentOptionsResponse, AxiosError<ErrorResponse>>({
        queryKey: Query.QueryKey.GymOptions.feature('equipment').build(),
        queryFn: async () =>
            request.get<GetGymEquipmentOptionsResponse>().then(Query.extractAxiosData),
    })
}

/**
 * The muscle groups an exercise can be filed under.
 *
 * @returns the query that fetches them.
 */
const useGetGymMuscleGroupOptions = () => {
    const request = new Query.RequestBuilder('Gym', 'Projects').setSubpath('/muscle-group').build()

    return useQuery<GetGymMuscleGroupOptionsResponse, AxiosError<ErrorResponse>>({
        queryKey: Query.QueryKey.GymOptions.feature('muscle-group').build(),
        queryFn: async () =>
            request.get<GetGymMuscleGroupOptionsResponse>().then(Query.extractAxiosData),
    })
}

export const GymQueries = {
    Routines: {
        useGet: useGetGymUserRoutines,
    },
    Exercises: {
        useGet: useGetGymExercises,
    },
    Difficulty: {
        useGet: useGetGymDifficultyOptions,
    },
    Equipment: {
        useGet: useGetGymEquipmentOptions,
    },
    MuscleGroup: {
        useGet: useGetGymMuscleGroupOptions,
    },
}
