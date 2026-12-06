import { WorkoutViewProps } from "./WorkoutView.types"
import { format } from "date-fns"
import Link from "next/link";
import ExerciseCard from "./ExerciseCard";
import getWorkoutStats from "./utils/getWorkoutStats";
import WorkoutStatusBadge from "@/src/entities/workout/ui/WorkoutStatusBadge";

export function WorkoutView({workout}: WorkoutViewProps) {
    const exercises = workout.exercises
    const workoutStats = getWorkoutStats(workout)

    return (
        <div className="h-screen flex flex-col"> 

 

            <div className="flex flex-1 items-center justify-center">
                <div className="flex justify-center items-center h-screen page-bg relative">
                    <div className="flex flex-col rounded-2xl shadow-md w-[720px]">
                        <div className="bg-white h-[50px] rounded-t-2xl">
                            <div className="p-4">
                                <Link href={'/athlete/workouts'}>← Back</Link>
                            </div>
                        </div>
                        <div className="p-6 backdrop-blur-md bg-white/30 flex gap-5 flex-col">

                            <div className="flex">
                                <div className="flex flex-1 flex-col gap-1 items-center justify-center">
                                    <div className="flex gap-3">
                                        <span className="font-semibold text-2xl">{workout.title}</span>
                                        <WorkoutStatusBadge status={workout.status}/>
                                    </div>
                                    
                                    <span className="italic text-gray-600">{format(workout.date, 'd MMMM yyyy')}</span>
                                </div>

                                <div className="flex gap-5 items-center flex-1 bg-white-100 rounded-xl border-2 border-indigo-300">
                                    <span className="flex-1 text-center italic">Exercises: {workoutStats.totalExercises}</span>
                                    <span className="flex-1 text-center italic">Sets: {workoutStats.totalSets}</span>
                                    <span className="flex-1 text-center italic">Reps: {workoutStats.totalReps}</span>
                                </div>

                            </div> 

                            <div className="flex flex-col gap-3">
                                {exercises.map(e => (
                                    <ExerciseCard key={e.id} id={e.id} name={e.name} order={e.order} sets={e.sets}/>
                                ))}
                            </div>



                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}