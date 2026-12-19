// @ts-nocheck — skill example, outside the tsconfig include.

import { Server } from '@common-utils'
import { Router } from '@common-utils/Server/Router'
import { FeatureService } from './Feature.service'
import { FeatureAuth } from './Feature.auth'
import { AuthMiddleware } from '../Auth'
import type {
    DeleteFeatureRequest,
    DeleteFeatureResponse,
    GetFeatureRequest,
    GetFeatureResponse,
    GetFeaturesRequest,
    GetFeaturesResponse,
    PatchFeatureRequest,
    PatchFeatureResponse,
    PostFeatureRequest,
    PostFeatureResponse,
} from '@api/app'

const router = Router()

// GET /api/feature — list all (admin-facing).
router.get<GetFeaturesRequest, GetFeaturesResponse>('/', AuthMiddleware.requireAdmin, async (_req, res) => {
    const features = await FeatureService.list()
    Server.ApiResponder.ok(res, { features })
})

// GET /api/feature/session — the current session's own record. A fixed path
// declared before `/:id`, or the id route swallows it.
router.get<GetFeatureRequest, GetFeatureResponse>('/session', AuthMiddleware.authenticate, async (req, res) => {
    const current = await FeatureAuth.getCurrent(req)
    Server.ApiResponder.ok(res, await FeatureService.get(current.id))
})

// GET /api/feature/:id — single by id.
router.get<GetFeatureRequest, GetFeatureResponse>('/:id', AuthMiddleware.authenticate, async (req, res) => {
    const feature = await FeatureService.get(req.params.id)
    Server.ApiResponder.ok(res, feature)
})

// POST /api/feature — create one.
router.post<PostFeatureRequest, PostFeatureResponse>('/', AuthMiddleware.authenticate, async (req, res) => {
    const feature = await FeatureService.create(req.body)
    Server.ApiResponder.created(res, feature)
})

// POST /api/feature/confirm — act on a token, no auth: the caller has no
// session yet, the token is the proof.
router.post<PostFeatureRequest, PostFeatureResponse>('/confirm', async (req, res) => {
    const data = await FeatureService.confirm(req.body)
    Server.ApiResponder.ok(res, data)
})

// PATCH /api/feature/:id — partial update.
router.patch<PatchFeatureRequest, PatchFeatureResponse>('/:id', AuthMiddleware.authenticate, async (req, res) => {
    const feature = await FeatureService.update(req.params.id, req.body)
    Server.ApiResponder.ok(res, feature)
})

// DELETE /api/feature/:id — remove one, then answer with no body.
router.delete<DeleteFeatureRequest, DeleteFeatureResponse>('/:id', AuthMiddleware.authenticate, async (req, res) => {
    await FeatureService.remove(req.params.id)
    Server.ApiResponder.created(res)
})

// GET /api/feature/export — a non-JSON body, for a caller that reads text.
router.get<GetFeaturesRequest, GetFeaturesResponse>('/export', AuthMiddleware.authenticate, async (_req, res) => {
    Server.ApiResponder.text(res, '<<<OK>>>')
})

export { router as FeatureRouter }
