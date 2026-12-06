"use client"

import { WorkoutPlanProps } from "./WorkoutPlan.types"
import { groupSets } from "@/src/entities/workout/utils/groupSets"

export default function WorkoutPlan({
  workout,
  selectedExerciseId,
  selectExercise,
}: WorkoutPlanProps) {
  return (
    <div className="p-6 space-y-4">

      <h3 className="font-medium">Workout preview</h3>

      {workout.exercises.length === 0 ? (
        <p className="text-sm text-gray-400">
          You do not have any exercises yet.
        </p>
      ) : (
        <div className="space-y-2">
          {workout.exercises.map((e) => {
            const grouped = groupSets(e.sets)

            return (
              <div
                key={e.id}
                className={`text-sm space-y-1 cursor-pointer p-1 rounded ${
                  selectedExerciseId === e.id
                    ? "border-2 border-blue-500 bg-blue-50"
                    : "border border-transparent"
                }`}
                onClick={() => {
                  selectExercise(e)
                }}
              >
                <div className="font-medium">{e.name}</div>

                {Object.values(grouped).map((set, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span>
                      {set.weight}kg - {set.reps} reps x {set.count} sets
                    </span>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}