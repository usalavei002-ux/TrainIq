"use server"

import { deleteWorkoutFromDb } from "../deleteWorkout.repo"

export default async function deleteWorkout(id: string): Promise<void> {
  if (!id) {
    throw new Error("Workout id is required for delete")
  }

  await deleteWorkoutFromDb(id)
}
