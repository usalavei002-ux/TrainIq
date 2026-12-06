'use server'

import { deleteAppointmentRequestById, getAppointmentRequestById } from "@/src/entities/appointments-requests/model/appointments-requests.repo"
import { createCoachAppointment } from "@/src/entities/appointments/api/appointments.server.repo"
import { slotIsAvailable } from "@/src/entities/reserved-slots/api/reserverSlots.repo"
import getCurrentUser from "@/src/entities/user/api/getCurrentUser"
import { createPlannedWorkout } from "@/src/entities/workout/model/workout.repo"

export default async function aproveAppointmentAction(appointmentId: string, athleteName: string,) {
    const user = await getCurrentUser()

    const appointment = await getAppointmentRequestById(appointmentId)

    if (!appointment) throw new Error('Request not found')

    if (appointment.coachId !== user.id) throw new Error('Coach not found')

    const startAt = new Date(appointment.date)

    const endAt = new Date(
        startAt.getTime() + appointment.duration * 60_000
    )
    
    const requestData = {
        start: startAt,
        end: endAt,
        coachId: user.id,
    }
    
    const isAvailable = await slotIsAvailable(requestData)

    if(!isAvailable) throw new Error ('Slot is reserved')

    const newWorkoutId = await createPlannedWorkout({
        userId: appointment.athleteId,
        date: appointment.date,
        status: 'planned',
        title:  'Mew Workout'
    })

    const apointmentData = {
        coachId: user.id,
        athleteId: appointment.athleteId,
        startAt: appointment.date,
        endAt: new Date(endAt),
        workoutDuration: String(appointment.duration),
        workoutId: newWorkoutId,
    }

    const newAppointment = await createCoachAppointment(apointmentData)

    await deleteAppointmentRequestById(appointmentId)

    return newAppointment
}