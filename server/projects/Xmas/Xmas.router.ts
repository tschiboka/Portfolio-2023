import express from 'express'
import { last } from 'ramda'
import { Server, ApiMessage, isEmpty } from '@common-utils'
import { TypedRequest } from '@common-types'
import { XmasModel } from './Xmas.model'
import { XmasSchema } from './Xmas.schema'
import { UsersModel } from '../../App/Users'
import { AuthMiddleware } from '../../App/Auth'
import type { XmasMessage as XmasMessageEntity, XmasCandles } from '@common-types'
import type {
    GetCandlesRes,
    GetMessagesReq,
    GetMessagesRes,
    GetPingRes,
    PostMessageReq,
    PostMessageRes,
    PutCandlesReq,
    PutCandlesRes,
} from './Xmas.types'

export const XmasRouter = express
    .Router()
    .get('/', (_req: TypedRequest, res: GetPingRes) =>
        Server.ApiResponder.ok(res, { data: { message: ApiMessage.ok() } }),
    )
    .get('/device', (_req: TypedRequest, res) => Server.ApiResponder.text(res, '<<<OK>>>'))
    .post(
        '/message',
        AuthMiddleware.authenticate,
        async (req: PostMessageReq, res: PostMessageRes) => {
            const { error } = XmasSchema.Message.validate(req.body)
            if (error) throw Server.ApiResponder.badRequest(error)

            const xmasMessage = new XmasModel.Message(req.body)
            await xmasMessage.save()

            return Server.ApiResponder.created(res, { message: ApiMessage.sent('message') })
        },
    )
    .get(
        '/message',
        AuthMiddleware.authenticate,
        async (req: GetMessagesReq, res: GetMessagesRes) => {
            const { userId } = req.query
            if (!userId) throw Server.ApiResponder.badRequest(ApiMessage.required('userId'))

            const user = await UsersModel.findById(userId)
            if (!user) throw Server.ApiResponder.notFound('user')

            if (user.isAdmin) {
                const messages = await XmasModel.Message.find()
                    .sort({ createdAt: -1 })
                    .lean<XmasMessageEntity[]>()
                return Server.ApiResponder.ok(res, { data: messages })
            }

            const messages = await XmasModel.Message.find({ userId: user._id })
                .sort({ createdAt: -1 })
                .lean<XmasMessageEntity[]>()
            return Server.ApiResponder.ok(res, { data: messages })
        },
    )
    .get('/message/device', async (_req: TypedRequest, res) => {
        const messages = await XmasModel.Message.find()
        const unreadMessages = messages.filter(({ isRead }: { isRead: boolean }) => !isRead)

        const lastMsg = last(messages)
        const lastMessage = lastMsg ? [lastMsg] : []
        const responseMessages = unreadMessages.length ? unreadMessages : lastMessage

        const textResponse = responseMessages.map(
            (msg) => `${msg.name}:${msg.message}:${!msg.isRead}`,
        )[0]
        return Server.ApiResponder.text(res, `<<<${textResponse}>>>`)
    })
    .put('/message/device/markread', async (_req: TypedRequest, res) => {
        await XmasModel.Message.updateOne({ isRead: { $ne: true } }, { $set: { isRead: true } })

        return Server.ApiResponder.text(res, '<<<OK>>>')
    })
    .get(
        '/candles',
        AuthMiddleware.authenticate,
        async (_req: TypedRequest, res: GetCandlesRes) => {
            const candles = await XmasModel.Candle.find().lean<XmasCandles[]>()

            if (isEmpty(candles)) {
                const newCandle = new XmasModel.Candle({
                    candle1: false,
                    candle2: false,
                    candle3: false,
                    candle4: false,
                })
                await newCandle.save()
                return Server.ApiResponder.ok(res, { data: { candles: newCandle.toObject() } })
            }

            return Server.ApiResponder.ok(res, { data: { candles: candles[0] } })
        },
    )
    .put(
        '/candles',
        AuthMiddleware.authenticate,
        async (req: PutCandlesReq, res: PutCandlesRes) => {
            const { error } = XmasSchema.Candle.validate(req.body)
            if (error) throw Server.ApiResponder.badRequest(error)

            const candles = await XmasModel.Candle.find()
            if (isEmpty(candles)) throw Server.ApiResponder.notFound('candles')

            const firstCandle = candles[0]
            Object.assign(firstCandle, req.body)
            await firstCandle.save()

            return Server.ApiResponder.ok(res, { data: { candles: firstCandle.toObject() } })
        },
    )
    .get('/candles/device', async (_req: TypedRequest, res) => {
        const candles = await XmasModel.Candle.find()

        if (isEmpty(candles)) return Server.ApiResponder.text(res, '<<<0000>>>')

        const firstCandle = candles[0]
        const candleState = [
            firstCandle.candle1,
            firstCandle.candle2,
            firstCandle.candle3,
            firstCandle.candle4,
        ]
            .map((c: boolean) => (c ? '1' : '0'))
            .join('')
        return Server.ApiResponder.text(res, `<<<${candleState}>>>`)
    })
