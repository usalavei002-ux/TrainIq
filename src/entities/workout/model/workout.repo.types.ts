import { PeriodState } from "@/src/pages/workout-history/utils"

export type StatusState = 'done' | 'planned' | '' | 'requested'

export type Filters = {
    period?: PeriodState,
    status?: StatusState,
    exerciseName?: string
    userId: string,
}

export type GetWorkoutByDateProps = {
    userId: string,
    date: string,
}

export type CreatePlannedWorkoutProps = {
    userId: string,
    date: Date,
    status: StatusState,
    title: string,
}
