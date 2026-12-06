"use server"

import { createWorkout } from "@/src/entities/workout/model/workout.repo"
import { DraftWorkout, DbWorkout } from "@/src/entities/workout/types"

export default async function planNewWorkout(data: DraftWorkout, userId: string): Promise<DbWorkout> {

  const workoutToSave: DbWorkout = {
    id: crypto.randomUUID(),
    date: data.date,
    title: data.title,
    status: "planned",

    exercises: data.exercises.map((ex, exIndex) => {
      return {
        id: ex.id ?? crypto.randomUUID(),
        name: ex.name,
        order: exIndex,

        sets: ex.sets.map((set, i) => ({
          id: set.id ?? crypto.randomUUID(),
          weight: set.weight,
          reps: set.reps,
          order: i,
        })),
      }
    }),
  }

  await createWorkout(workoutToSave, userId)
  return workoutToSave
}