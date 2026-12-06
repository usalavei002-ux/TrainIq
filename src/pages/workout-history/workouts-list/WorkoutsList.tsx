import { DbWorkout } from "@/src/entities/workout/types";
import { Dumbbell } from 'lucide-react'
import Exercises from "../../../features/workout-history/Exercises";
import Link from "next/link";
import { format } from "date-fns"
import WorkoutStatusBadge from "../../../entities/workout/ui/WorkoutStatusBadge";


export default function WorkoutsList({ workouts }: { workouts: DbWorkout[] }) {
    return (
        <div className="h-[320px] overflow-y-auto grid grid-cols-2 gap-3 p-6">
            {workouts.map((w) => (
                <Link
                    href={`/athlete/workouts/${w.id}`}
                    key={w.id}
                    className="block h-32 bg-gray-50 rounded-lg px-3 shadow-sm border hover:shadow-md transition cursor-pointer"
                >
                    <div className="flex justify-between items-center">

                        <div className="flex gap-3 items-center">
                            <Dumbbell />

                            <div className="flex flex-col">
                                <h1 className="text-xl font-bold">
                                    {w.title}
                                </h1>
                                <p className="italic text-gray-600">
                                    {format(w.date, 'd MMMM yyyy')}
                                </p>
                            </div>
                        </div>

                        <WorkoutStatusBadge status={w.status} />
                    </div>

                    <Exercises exercises={w.exercises} />
                </Link>
            ))}
        </div>
    )
}