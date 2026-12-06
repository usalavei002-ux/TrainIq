import { DbWorkout } from "@/src/entities/workout/types"
import { format } from 'date-fns'

export default function WorkoutCard({workout}: {workout: DbWorkout}) {
    return (
        <div>
            <div>
                {workout.title}
                {format(workout.date, 'yyyy-MM-dd')}
                {workout.exercises.map((ex, i) => (
                    <div key={i}>
                        {ex.name} - {ex.sets.map((set, i) => (
                            <div key={i}>
                                {set.weight}kg x {ex.sets.length} sets
                            </div>
                        ))}
                        {workout.status}
                    </div>
                )
                )}
            </div>
        </div>
    )
}