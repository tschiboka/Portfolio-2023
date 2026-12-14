import { HttpStatus } from '../../Server/HttpStatus'

const failureKinds: [number, string][] = [
    [HttpStatus.UNAUTHORIZED, 'unauthorized'],
    [HttpStatus.FORBIDDEN, 'forbidden'],
    [HttpStatus.INTERNAL_SERVER_ERROR, 'server'],
    [HttpStatus.BAD_REQUEST, 'other'],
    [HttpStatus.NOT_FOUND, 'other'],
]

const sessionEndings: [number, number][] = [
    [HttpStatus.UNAUTHORIZED, 1],
    [HttpStatus.FORBIDDEN, 0],
    [HttpStatus.INTERNAL_SERVER_ERROR, 0],
    [HttpStatus.NOT_FOUND, 0],
]

const noticeKinds: [number, string][] = [
    [HttpStatus.UNAUTHORIZED, 'unauthorized'],
    [HttpStatus.FORBIDDEN, 'forbidden'],
    [HttpStatus.INTERNAL_SERVER_ERROR, 'server'],
    [HttpStatus.BAD_REQUEST, 'other'],
]

export const ApiClientMocks = {
    failureKinds,
    sessionEndings,
    noticeKinds,
    path: '/api/settings',
}
