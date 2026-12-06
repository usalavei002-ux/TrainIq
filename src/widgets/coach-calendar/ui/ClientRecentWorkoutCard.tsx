import { StatusState } from "@/src/entities/workout/model"
import WorkoutStatusBadge from "@/src/entities/workout/ui/WorkoutStatusBadge"
import { Ellipsis, Dumbbell, CalendarDays } from "lucide-react"

export type ClietnRecentWorkoutsProps = {
    title: string,
    date: string,
    status: StatusState,
    exercises: number,
}

export default function ClientRecentWorkoutCard({
    title,
    date,
    status,
    exercises
}: ClietnRecentWorkoutsProps) {
    return (
        <div className="flex flex-row items-center rounded-xl border border-border/50bg-muted/20 px-3 py-2 w-full gap-4">
            <div className="flex flex-col">
                <span className="font-bold">{title}</span>
                <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-muted/60 px-2 py-1 text-xs text-muted-foreground">
                        <Dumbbell className="size-3.5" />
                        {exercises} exercises
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-md bg-muted/60 px-2 py-1 text-xs text-muted-foreground">
                        <CalendarDays className="size-3.5" />
                        {date}
                    </span>
                </div>

            </div>


            <div className="flex flex-row gap-1 ml-auto">
                <WorkoutStatusBadge status={status}/>
                <button   
                    className="
                        cursor-pointer
                        p-1
                        rounded-2xl
                        border border-transparent
                        transition-all duration-200
                        hover:border-gray-200
                        hover:bg-indigo-50/30
                    ">
                    <Ellipsis />
                </button>
            </div>

            
        </div>
    )
}