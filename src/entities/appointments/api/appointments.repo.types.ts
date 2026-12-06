export type AppointsmentsFromDb = {
    id: string,
    coach_id: string,
    athlete_id: string,
    start_at: string,
    end_at: string,
}

export type CreateCoachAppointmentProps = {
    coachId: string,
    athleteId: string,
    startAt: Date,
    endAt: Date,
    workoutDuration: string,
    workoutId: string,
}

export type RescheduleAppointmentByIdProps = {
    id: string,
    start: Date,
    end: Date,
    coachId: string,
}
