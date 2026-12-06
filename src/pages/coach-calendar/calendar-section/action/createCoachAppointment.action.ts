'use server'

import { deleteAppointmentRequestById } from "@/src/entities/appointments-requests/model/appointments-requests.repo";
import { createCoachAppointment } from "@/src/entities/appointments/api/appointments.server.repo";
import { CreateCoachAppointmentProps } from "@/src/entities/appointments/api/appointments.repo.types";
import getCurrentUser from "@/src/entities/user/api/getCurrentUser";
import { planeRequestedWorkout } from "@/src/entities/workout/model/workout.repo";

export type NewAppointment = {
    athleteId: string,
    startAt: Date,
    endAt: Date,
    duration: string,
}

export type CreateCoachActionProps = {
    data: NewAppointment,
    requestId?: string,
}

export default async function createCoachAppointmentAction({data, requestId}: CreateCoachActionProps) {
    const user = await getCurrentUser()

    const newWorkoutId = await planeRequestedWorkout(data.athleteId, data.startAt, 'requested', 'New workout')
    console.log('newWorkoutId', newWorkoutId)

    const appointmentUpload: CreateCoachAppointmentProps = {
        coachId: user.id,
        athleteId: data.athleteId,
        startAt: data.startAt,
        endAt: data.endAt,
        workoutId: newWorkoutId,
        workoutDuration: data.duration
    }

    const appointmentInfo = await createCoachAppointment(appointmentUpload)

    if (requestId) {
        await deleteAppointmentRequestById(requestId)
    }

    return appointmentInfo
}