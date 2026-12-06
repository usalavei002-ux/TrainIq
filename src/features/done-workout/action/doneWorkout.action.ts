'use server'

import updateWorkoutStatus from "../model/doneWorkout.repo"
import { StatusState } from "@/src/entities/workout/model"
import { getWorkoutByDate } from "@/src/entities/workout/model/workout.repo"
import { DbWorkout } from "@/src/entities/workout/types"

export default async function doneWorkoutAction (id: string, status: StatusState, date: string): Promise<DbWorkout | null> {
    await updateWorkoutStatus(id, status)
    const workout = await getWorkoutByDate(date)
    return workout
}
