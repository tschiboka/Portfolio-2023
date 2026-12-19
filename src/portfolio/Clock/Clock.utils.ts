/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import moment from 'moment'
import { CanvasType, Centre, DateTime, Line } from '@common-utils'
import { Const } from '@common-ux/Const'
import { ClockConstants } from './Clock.constants'
import type { Nullable } from '@common-utils'
import type { ClockData } from './Clock.types'

/**
 * The moment as the face prints it.
 *
 * @returns the date, and the parts the hands and the caption read.
 */
const getDateTime = (): ClockData => {
    const dateTime = Date.now()
    return {
        dayOfWeek: moment(dateTime).format('ddd'),
        day: moment(dateTime).format('DD'),
        month: moment(dateTime).format('MMM'),
        year: moment(dateTime).format('YYYY'),
        hour: parseInt(moment(dateTime).format('HH')),
        min: parseInt(moment(dateTime).format('mm')),
        sec: parseInt(moment(dateTime).format('ss')),
        formatted: moment(dateTime).format('ddd, MM YYYY @HH:mm:ss'),
    }
}

type StartLoopProps = { setClock: (clock: Nullable<ClockData>) => void }
/**
 * Ticks the clock once a second.
 *
 * @param props - the writer each tick hands a new moment to.
 * @returns the interval, to clear when the screen goes.
 */
const startLoop = ({ setClock }: StartLoopProps) =>
    setInterval(() => {
        const updatedDateTime = getDateTime()
        setClock(updatedDateTime)
    }, DateTime.Units.Ms.fromSec())

/**
 * The three hands, each with the length, colour and width it is drawn at.
 *
 * @param props - the moment the hands show.
 * @returns one description per hand.
 */
const getHands = ({ sec, min, hour }: ClockData) => [
    {
        radiusFactor: 0.9,
        color: Const.Color.Black[4],
        value: sec,
        degrees: 60,
        width: 1,
    },
    {
        radiusFactor: 0.8,
        color: Const.Color.Black[5],
        value: min,
        degrees: 60,
        width: 2,
    },
    {
        radiusFactor: 0.7,
        color: Const.Color.Gray[1],
        value: (hour % ClockConstants.hoursPerFace) + min * ClockConstants.minutesPerHour,
        degrees: 12,
        width: 4,
    },
]

/**
 * Draws the hour, minute and second hands for the moment given.
 *
 * @param clock - the moment to draw.
 * @param canvasObj - the canvas to draw on.
 */
const drawHands = (clock: ClockData, canvasObj: CanvasType) => {
    const { radius, centre, drawLine } = canvasObj

    const hands = getHands(clock)
    hands.map(({ radiusFactor, color, value, width, degrees }) => {
        const angle = getAngle(value || 0, degrees)
        drawLineFromCentre(centre, angle, radius * radiusFactor, width, color, drawLine)
    })
}

/**
 * The angle a position on the face sits at.
 *
 * @param unit - the position within the face.
 * @param degrees - how many units make a full turn.
 * @returns the angle in radians.
 */
const getAngle = (unit: number, degrees: number) => {
    const secAngleDegrees = (unit / degrees) * 360
    return (secAngleDegrees * Math.PI) / 180
}

/**
 * A line from the face's centre out to one position on its rim.
 *
 * @param centre - the face's centre, in pixels.
 * @param angle - where the line points, in radians.
 * @param radius - how far it reaches.
 * @param width - the line's width.
 * @param color - the line's colour.
 * @param drawLine - the canvas call it draws through.
 */
const drawLineFromCentre = (
    centre: Centre,
    angle: number,
    radius: number,
    width: number,
    color: string,
    drawLine: (line: Line) => void,
) => {
    const x = centre.x + radius * Math.sin(angle) - width / 2
    const y = centre.y - radius * Math.cos(angle) - width / 2

    const props = {
        start: {
            x: { value: 50, type: 'pc' as const },
            y: { value: 50, type: 'pc' as const },
        },
        end: {
            x: { value: x },
            y: { value: y },
        },
        config: { color, width },
    }
    drawLine(props)
}

/**
 * A circle drawn from the face's centre.
 *
 * @param canvasObj - the canvas it draws on.
 * @param radius - the circle's radius.
 * @param width - its stroke width.
 * @param color - its colour.
 * @param fill - whether it is filled rather than stroked.
 */
const drawFromCentre = (
    canvasObj: CanvasType,
    radius: number,
    width: number,
    color: string,
    fill: boolean,
) => {
    const { drawCircle, centre } = canvasObj
    const props = {
        start: {
            x: { value: centre.x, type: 'px' as const },
            y: { value: centre.y, type: 'px' as const },
        },
        radius,
        config: { color, width, fill },
    }
    drawCircle(props)
}

/**
 * The minute marks and hour ticks, over the gloss that lifts the centre.
 *
 * @param canvasObj - the canvas to draw on.
 */
const drawGrooves = (canvasObj: CanvasType) => {
    const { radius, centre, drawLine } = canvasObj

    const degreesMin = [...Array(ClockConstants.minutesPerHour).keys()]
    degreesMin.map((degree) =>
        drawLineFromCentre(
            centre,
            getAngle(degree, ClockConstants.minutesPerHour),
            radius,
            1,
            '#333',
            drawLine,
        ),
    )

    const degreesHour = [...Array(ClockConstants.hoursPerFace).keys()].map(
        (d) => d * (ClockConstants.minutesPerHour / ClockConstants.hoursPerFace),
    )
    degreesHour.map((degree) =>
        drawLineFromCentre(
            centre,
            getAngle(degree, ClockConstants.minutesPerHour),
            radius,
            ClockConstants.hourTickWidth,
            '#333',
            drawLine,
        ),
    )

    drawFromCentre(canvasObj, radius * ClockConstants.glossRadiusFactor, 1, '#0a0a0a', true)
}

export const ClockUtils = { getDateTime, startLoop, drawHands, drawGrooves }
