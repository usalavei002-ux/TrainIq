import { ManualReservation } from "@/src/pages/coach-calendar/CoachCalendarPage";
import type { Appointment } from "@/src/entities/appointments/types/types";

export type ReservedSlot = {
    id: string
    start: Date
    end: Date
}

export default function buildReservedSlots(appointments: Appointment[], manualReservations: ManualReservation[], reservedSlots: ManualReservation[]) {
    const result: ReservedSlot[] = []
    
    const slots = [
        ...manualReservations,
    
        ...reservedSlots,

        ...appointments.map(appointment => ({
            id: appointment.id,
            start: new Date(appointment.start),
            end: new Date(appointment.end),
        }))
    ]

    slots.sort((a, b) =>
        a.start.getTime() - b.start.getTime()
    )

    for (const slot of slots) {
        if (result.length === 0) {
            result.push(slot)
            continue
        }

        const lastSlot = result[result.length - 1]

        if (slot.start < lastSlot.end) {
            lastSlot.end = new Date(Math.max(lastSlot.end.getTime(), slot.end.getTime()))
        } else {
            result.push(slot)
        }
    }
    return result
}