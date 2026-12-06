'use server'

import { getCoachByClientId } from "@/src/entities/coach-clients/api/clients.repo";
import { getCoachSlotsByDate } from "@/src/entities/reserved-slots/api/reserverSlots.repo";
import getCurrentUser from "@/src/entities/user/api/getCurrentUser";
import { CoachClientSlot } from "@/src/entities/coach-clients/types";

export default async function getAvailableSlots(date: Date, duration: number,): Promise<CoachClientSlot[]> {
    const user = await getCurrentUser()

    const coachId = await getCoachByClientId(user.id)
    if (!coachId) {
        throw new Error("Coach not found")
    }

    const busySlots = await  getCoachSlotsByDate({date, coachId})

    
    return busySlots
}