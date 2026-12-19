import { useMutation, useQuery } from '@tanstack/react-query'
import { isTruthy, Query } from '@common-utils'
import { Session } from '@shared-context'
import type {
    GetXmasCandlesResponse,
    GetXmasMessagesResponse,
    GetXmasPingResponse,
    PostXmasMessagePayload,
    PostXmasMessageResponse,
    PutXmasCandlesPayload,
    PutXmasCandlesResponse,
} from '@api/projects'
import type { VoidFunction } from '@common-utils'

/**
 * Pings the advent endpoints, so a cold server is awake before the form is used.
 *
 * @returns the query carrying the ping.
 */
const useGetPagePingData = () => {
    const request = new Query.RequestBuilder('Xmas', 'Projects').build()

    return useQuery({
        queryKey: Query.QueryKey.XmasPagePing.build(),
        queryFn: async () => await request.get<GetXmasPingResponse>(),
    })
}

type UsePostMessageProps = { onSuccess: VoidFunction }
/**
 * Posts one message to the wall.
 *
 * @param props - what to run once the message has landed.
 * @returns the mutation that posts it.
 */
const usePostMessage = ({ onSuccess }: UsePostMessageProps) => {
    const token = Session.useContext().session?.token

    const request = new Query.RequestBuilder('Xmas', 'Projects')
        .setSubpath('/message')
        .withAuthToken(token)
        .build()

    return useMutation({
        mutationKey: Query.QueryKey.XmasMessage.build(),
        mutationFn: async (payload: PostXmasMessagePayload) =>
            await request.post<PostXmasMessageResponse>(payload),
        onSuccess,
    })
}

type UseGetMessagesProps = { userId?: string }
/**
 * Reads the messages one reader left, or every message when no reader is named.
 *
 * @param props - the reader whose messages are read.
 * @returns the query carrying them.
 */
const useGetMessages = ({ userId }: UseGetMessagesProps) => {
    const token = Session.useContext().session?.token
    const request = new Query.RequestBuilder('Xmas', 'Projects')
        .setSubpath('/message')
        .setQuery({ userId })
        .withAuthToken(token)
        .build()

    return useQuery({
        queryKey: Query.QueryKey.XmasMessage.build(),
        queryFn: async () => await request.get<GetXmasMessagesResponse>(),
        enabled: isTruthy(userId),
    })
}

/**
 * Reads which candles are lit.
 *
 * @returns the query carrying the four candles.
 */
const useGetCandles = () => {
    const token = Session.useContext().session?.token
    const request = new Query.RequestBuilder('Xmas', 'Projects')
        .setSubpath('/candles')
        .withAuthToken(token)
        .build()

    return useQuery({
        queryKey: Query.QueryKey.XmasCandles.build(),
        queryFn: async () => await request.get<GetXmasCandlesResponse>(),
        enabled: isTruthy(request),
    })
}

/**
 * Writes which candles are lit.
 *
 * @returns the mutation that writes them.
 */
const usePutCandles = () => {
    const token = Session.useContext().session?.token
    const request = new Query.RequestBuilder('Xmas', 'Projects')
        .setSubpath('/candles')
        .withAuthToken(token)
        .build()

    return useMutation({
        mutationKey: Query.QueryKey.XmasCandles.build(),
        mutationFn: async (payload: PutXmasCandlesPayload) =>
            await request.put<PutXmasCandlesResponse>(payload),
    })
}

export const XmasQueries = {
    PagePing: {
        useGet: useGetPagePingData,
    },
    Messages: {
        useGet: useGetMessages,
        usePost: usePostMessage,
    },
    Candles: {
        useGet: useGetCandles,
        usePut: usePutCandles,
    },
}
