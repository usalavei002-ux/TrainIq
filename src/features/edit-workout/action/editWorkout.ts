"use server"

import { DraftWorkout, DbWorkout } from "@/src/entities/workout/types"
import { updateWorkout } from "@/src/entities/workout/model/workout.repo"

export default async function editWorkout(data: DraftWorkout): Promise<DbWorkout | null> {
  if (!data.id) {
    throw new Error("Workout id is required for update")
  }

  const workoutToSave: DbWorkout = {
    id: data.id,
    date: data.date,
    title: data.title,
    status: data.status,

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

  try {
    await updateWorkout(workoutToSave)
  } catch (e) {
    console.log(e)
  } finally {
    return workoutToSave
  }
}