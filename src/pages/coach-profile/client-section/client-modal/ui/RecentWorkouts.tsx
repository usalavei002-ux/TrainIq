import { DbWorkout, WorkoutForClientModal } from "@/src/entities/workout/types"
import { format } from "date-fns"
import { Clock, Dumbbell } from "lucide-react"

import RecentWorkoutsEmptyState from "./RecentWorkoutsEmptyState"

export default function RecentWorkouts({
    recentWorkouts,
    workout,
}: {
    recentWorkouts: WorkoutForClientModal[],
    workout: DbWorkout | null,
}) {
    if (recentWorkouts.length === 0) {
        return <RecentWorkoutsEmptyState />
    }

    return (
            <div className="space-y-2 m-2 w-full">
                



                <div
                    className="
                        relative
                        overflow-hidden
                        rounded-xl
                        border border-primary/50
                        bg-primary/[0.06]
                        ring-1 ring-primary/10
                        px-4 py-3
                    "
                >
                    {/* Accent */}
                    <div className="absolute inset-y-0 left-0 w-1 bg-primary" />

                    <div className="flex items-center justify-between gap-3 pl-1">
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">
                                {workout?.title}
                            </p>

                            <div className="mt-1.5 flex items-center gap-3 text-[11px] text-muted-foreground">
                                <span>
                                    {workout?.date &&
                                        format(workout.date, "dd.MM.yyyy")}
                                </span>

                                <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />

                                <span>
                                    {workout?.exercises.length}{" "}
                                    {workout?.exercises.length === 1
                                        ? "exercise"
                                        : "exercises"}
                                </span>
                            </div>
                        </div>

                        <span
                            className="
                                shrink-0
                                rounded-full
                                border border-primary/30
                                bg-primary/10
                                px-2.5 py-1
                                text-[10px]
                                font-medium
                                capitalize
                                text-primary
                            "
                        >
                            {workout?.status}
                        </span>
                    </div>
                </div>








                {recentWorkouts.map((workout) => (
                    <div
                        key={workout.id}
                        className="
                            flex items-center gap-2
                            rounded-xl
                            border border-border/50
                            bg-muted/20
                            px-2 py-1
                            transition-colors
                            hover:bg-muted/40
                        "
                    >
                        {/* Workout info */}
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">
                                {workout.title}
                            </p>

                            <div className="mt-1 flex items-center gap-3 text-[11px] text-muted-foreground">
                                <span>
                                    {format(workout.date, "dd.MM.yyyy")}
                                </span>

                                <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />

                                <span className="flex items-center gap-1">
                                    <Dumbbell className="size-3" />
                                    {workout.exercises.length}{" "}
                                    {workout.exercises.length === 1
                                        ? "exercise"
                                        : "exercises"}
                                </span>
                            </div>
                        </div>

                        {/* Status */}
                        <span
                            className="
                                shrink-0
                                rounded-full
                                border border-border/50
                                bg-background/70
                                px-2.5 py-1
                                text-[10px]
                                font-medium
                                capitalize
                                text-muted-foreground
                            "
                        >
                            {workout.status}
                        </span>
                    </div>
                ))}
            </div>
    )
}