export type CreateRequestProps = {
    coachId: string,
    athleteId: string,
    date: Date,
    duration: number,
}

export type Request = {
    id: string,
    athleteId: string,
    athleteFirstname: string,
    athleteLastname: string,
    date: Date,
    duration: number,
}

export type AppointmentRequest = {
    id: string,
    date: Date,
    coachId: string,
    duration: number,
    athleteId: string,
}