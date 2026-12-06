import { DbWorkoutExercise } from "@/src/entities/workout/types"
import { Sets } from "@/src/pages/workout-page/Sets"

export default function ExerciseCard(exercise: DbWorkoutExercise ) {
    return (
        <div className="flex w-full bg-white rounded-xl shadow-sm px-3">
            <div className="flex gap-3 px-2 flex-1 items-center">
                <span>{exercise.order + 1}</span>
                <span>{exercise.name}</span>
            </div>

            <div className="flex flex-col gap-2 text-sm py-1 flex-1">
                <div className="grid grid-cols-4 font-semibold">
                    <span>weight</span>
                    <span>reps</span>
                    <span>sets</span>
                    <span>value</span>
                </div>
                <Sets sets={exercise.sets}/>
            </div>
        </div>
    )

} 

