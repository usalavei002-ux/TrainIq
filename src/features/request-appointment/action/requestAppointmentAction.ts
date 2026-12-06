'use server'

import { createRequest } from "@/src/entities/appointments-requests/model/appointments-requests.repo";
import { getCoachByClientId } from "@/src/entities/coach-clients/api/clients.repo";
import getCurrentUser from "@/src/entities/user/api/getCurrentUser";
import { WorkoutForCalendar } from "@/src/entities/workout/types/db";

export default async function requestAppointmentAction(date: Date | null, duration: string): Promise<WorkoutForCalendar> {
    console.log('requestDate', date)
    const user = await getCurrentUser()
    
    const coachId = await getCoachByClientId(user.id)
    if (!coachId) {
        throw new Error('Coach not found')
    }

    const safedate = date ?? new Date()
    
    const requestedWorkout = await createRequest({
        coachId,
        athleteId: user.id,
        date: safedate,
        duration: Number(duration),
    })

    
    return requestedWorkout
}