import { AxiosError } from 'axios'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Session } from '@shared-context'
import { Query } from '@common-utils'
import { AnagramMapType, Level } from '@projects/WordDuelArena/common'
import type { ErrorResponse, VoidFunction } from '@common-utils'
import type { LevelNameResponse, FrequencyType } from '@projects/WordDuelArena/common'

/**
 * Every saved level, by name.
 *
 * @returns the query that fetches them.
 */
const useGetLevelNames = () => {
    const request = new Query.RequestBuilder('WordDuelArena', 'Projects')
        .setSubpath('/level/name')
        .build()

    return useQuery<LevelNameResponse, AxiosError<ErrorResponse>>({
        queryKey: Query.QueryKey.LevelNames.build(),
        queryFn: async () => {
            const response = await request.get<LevelNameResponse>()
            return response.data
        },
    })
}

/**
 * One saved level, with the words it asks for.
 *
 * @param name - the level to read.
 * @returns the query that fetches it.
 */
const useGetLevel = (name: string) => {
    const request = new Query.RequestBuilder('WordDuelArena', 'Projects')
        .setSubpath('/level/name/' + name)
        .build()

    return useQuery<Level, AxiosError<ErrorResponse>>({
        queryKey: Query.QueryKey.Level.byId(name).build(),
        queryFn: async () => {
            const response = await request.get<Level>()
            return response.data
        },
    })
}

type UsePostLevelProps = { onSuccess: VoidFunction }
/**
 * Saves a finished level.
 *
 * @param props - the callback a saved level reports through.
 * @returns the mutation that posts it.
 */
const usePostLevel = ({ onSuccess }: UsePostLevelProps) => {
    const token = Session.useContext().session?.token
    const request = new Query.RequestBuilder('WordDuelArena', 'Projects')
        .setSubpath('/level')
        .withAuthToken(token)
        .skipToast()
        .build()

    return useMutation<void, AxiosError<ErrorResponse>, Level>({
        mutationKey: Query.QueryKey.LevelCreate.build(),
        mutationFn: async (payload: Level) => void (await request.post(payload)),
        onSuccess,
    })
}

/**
 * The dictionary, every word keyed by its sorted letters.
 *
 * @returns the query that fetches it.
 */
const useGetAnagramMap = () => {
    const token = Session.useContext().session?.token
    const request = new Query.RequestBuilder('WordDuelArena', 'Projects')
        .setSubpath('/word/anagrams')
        .withAuthToken(token)
        .build()

    return useQuery<AnagramMapType, AxiosError<ErrorResponse>>({
        queryKey: Query.QueryKey.AnagramMap.build(),
        queryFn: async () => {
            const response = await request.get<AnagramMapType>()
            return response.data
        },
    })
}

/**
 * How often each word is used, which is what a level's difficulty is read from.
 *
 * @returns the query that fetches them.
 */
const useGetWordFrequencies = () => {
    const token = Session.useContext().session?.token
    const request = new Query.RequestBuilder('WordDuelArena', 'Projects')
        .setSubpath('/word/frequencies')
        .withAuthToken(token)
        .build()

    return useQuery<FrequencyType, AxiosError<ErrorResponse>>({
        queryKey: Query.QueryKey.WordFrequencies.build(),
        queryFn: async () => {
            const response = await request.get<FrequencyType>()
            return response.data
        },
    })
}

export const LevelCreatorQueries = {
    useGet: useGetLevel,
    usePost: usePostLevel,
    Names: {
        useGet: useGetLevelNames,
    },
    AnagramMap: {
        useGet: useGetAnagramMap,
    },
    Frequencies: {
        useGet: useGetWordFrequencies,
    },
}
