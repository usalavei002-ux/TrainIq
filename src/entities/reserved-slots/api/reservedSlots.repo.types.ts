export type CreateReservedSlotProps = {
    coachId: string,
    start: Date,
    end: Date,
}

export type getCoachSlotsByDateProps = {
    date: Date,
    coachId: string,
}