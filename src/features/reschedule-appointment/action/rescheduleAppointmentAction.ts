"use server"

import { getAppointmentRequestById } from "@/src/entities/appointments-requests/model/appointments-requests.repo"
import { rescheduleAppointmentById } from "@/src/entities/appointments/api/appointments.server.repo"
import getCurrentUser from "@/src/entities/user/api/getCurrentUser"
import { createPlannedWorkout } from "@/src/entities/workout/model/workout.repo"

export type RescheduledAppointmentActionProps = {
    appointmentId: string, 
    athleteName: string,
}

export default async function rescheduleAppointmentAction({
    appointmentId,
    athleteName,
}: RescheduledAppointmentActionProps) {
    const user = await getCurrentUser()
    const appointment = await getAppointmentRequestById(appointmentId)

    if (!appointment) throw new Error('Request not found')
        
    if (appointment.coachId !== user.id) throw new Error('Coach not found')
    
    
    await createPlannedWorkout({
        userId: appointment.athleteId,
        date: appointment.date,
        status: 'planned',
        title: `${athleteName}'s workout`
    })

    const startAt = new Date(appointment.date)

    const endAt = new Date(
        startAt.getTime() + appointment.duration * 60_000
    )
    
    const requestData = {
        id: appointment.id,
        start: startAt,
        end: endAt,
        coachId: user.id,
    }

    return await rescheduleAppointmentById(requestData)
}