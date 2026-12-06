import { CoachClientSlot } from "@/src/entities/coach-clients/types"
import { set, addMinutes } from 'date-fns'

export type GetAvailableWorkoutStartProps = {
    busySlots: CoachClientSlot[],
    date: Date,
    duration: number,
}

export default function getAvailableWorkoutStart({busySlots, date, duration}: GetAvailableWorkoutStartProps) {

    const busyIntervals = busySlots.map(slot => ({
        start: new Date(slot.start),
        end: new Date(slot.end),
    }))

    const workingStart = set(date, {
        hours: 9,
        minutes: 0,
        seconds: 0,
        milliseconds: 0,
    })

    const workingEnd = set(date, {
        hours: 18,
        minutes: 0,
        seconds: 0,
        milliseconds: 0,
    })

    const availableStarts: Date[] = []

    let start = workingStart

    while (start < workingEnd) {
        const end = addMinutes(start, duration)

        if (end > workingEnd) {
            break
        }

        const overlaps = busyIntervals.some(busy =>
            start < busy.end &&
            end > busy.start
        )

        if (!overlaps) {
            availableStarts.push(start)
        }

        start = addMinutes(start, 15)
    }

    return availableStarts
}