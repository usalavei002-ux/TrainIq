import { DbWorkoutExercise } from "@/src/entities/workout/types";

export default function Exercises({exercises}: {exercises: DbWorkoutExercise[]}) {
    console.log('exercises from Exercises', exercises)
    return (
        <div className="py-5">
            {exercises.slice(0, 2).map(ex => (
                <div key={ex.id} className="pl-5">
                    - {ex.name}
                </div>
            ))}
            {exercises.length > 2 && (
                <div className="pl-5 text-gray-500">
                    +{exercises.length - 2} more exercises
                </div>
            )}
        </div>
    )
}