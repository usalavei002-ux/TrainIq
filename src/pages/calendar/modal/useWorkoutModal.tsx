import { useState } from "react"
import { UseWorkoutModalParams } from "./useWorkoutModal.types"
import { WorkoutFormData } from "./workout-form/WorkoutForm.scheme"

export function useWorkoutModal({
  workoutFromModal,
  setWorkout,
  initialDate,
  selectedExerciseId,
  setSelectedExerciseId,
}: UseWorkoutModalParams) {
  const [title, setTitle] = useState(workoutFromModal.title)


  // --- blocks → sets ---
  const blocksToSets = (blocks: WorkoutFormData["blocks"]) => {
    let order = 0

    return blocks.flatMap((block) =>
      Array.from({ length: Number(block.sets) }, () => ({
        id: crypto.randomUUID(),
        weight: Number(block.weight),
        reps: Number(block.reps),
        order: order++,
      }))
    )
  }
  // --- CREATE / UPDATE ---
  const addOrUpdateExercise = (data: WorkoutFormData) => {

    const sets = blocksToSets(data.blocks)
    // ✏️ UPDATE
    if (selectedExerciseId) {
      setWorkout((prev) => ({
        ...prev,
        title,
        date: initialDate,
        exercises: prev.exercises.map((ex) =>
          ex.id === selectedExerciseId
            ? {
                ...ex,
                name: data.exercise,
                sets,
              }
            : ex
        ),
      }))

      // reset
      setSelectedExerciseId(null)
      return
    }

    // ➕ CREATE
    const newExercise = {
      id: crypto.randomUUID(),
      name: data.exercise,
      order: workoutFromModal.exercises.length,
      sets,
    }

    setWorkout((prev) => ({
      ...prev,
      title,
      date: initialDate,
      exercises: [...prev.exercises, newExercise],
    }))

  }

  return {
    title,
    setTitle,
    addOrUpdateExercise,
  }
}