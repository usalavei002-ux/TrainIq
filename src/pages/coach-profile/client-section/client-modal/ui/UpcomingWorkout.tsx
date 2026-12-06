import type { DbWorkout } from "@/src/entities/workout/types"

import {
    BicepsFlexed,
    Calendar,
    Dumbbell,
} from "lucide-react"

import { format } from "date-fns"

import { Button } from "@/components/ui/button"

import UpcomingWorkoutEmptyState from "./UpcommingWorkoutEmptyState"

import ModalSection from "@/src/features/client-modal/ui/ModalSection"

export default function UpcomingWorkout({
    workout,
}: {
    workout: DbWorkout | null
}) {
    if (!workout) {
        return <UpcomingWorkoutEmptyState />
    }

    const exerciseCount = workout.exercises.length

    return (
            <div className="grid w-full flex flex-row gap-1 bg-white rounded-xl">

                {/* Workout info */}
                <div
                    className="
                        flex min-w-0 flex-col justify-between
                        rounded-2xl
                        border border-border/50
                        bg-muted/20
                        p-2
                        m-2
                    "
                >
                    <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Next workout
                        </p>

                        <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                            {workout.title}
                        </h3>

                        <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                            <Dumbbell className="size-4 shrink-0" />

                            <span>
                                {exerciseCount}{" "}
                                {exerciseCount === 1
                                    ? "exercise"
                                    : "exercises"}
                            </span>
                        </div>
                    </div>

                    <div className="mt-2">
                        <p className="mb-2 text-xs text-muted-foreground">
                            Exercises
                        </p>

                        <p className="line-clamp-2 text-sm leading-relaxed">
                            {workout.exercises
                                .map((exercise) => exercise.name)
                                .join(" · ")}
                        </p>
                    </div>
                </div>

                {/* Workout meta */}
                <div className="flex flex-row justify-between gap-4 m-2">

                    {/* Date */}
                    <div
                        className="
                            flex flex-col
                            rounded-2xl
                            border border-border/50
                            bg-muted/20
                            p-2
                            w-full
                        "
                    >
                        <Calendar className="size-5 text-muted-foreground" />

                        <span className="mt-3 text-xs text-muted-foreground">
                            Scheduled for
                        </span>

                        <span className="mt-1 text-lg font-semibold">
                            {format(workout.date, "dd.MM.yyyy")}
                        </span>
                    </div>

                    {/* Action */}
                    <Button
                        variant="outline"
                        className="h-11 cursor-pointer rounded-xl"
                    >
                        View Workout
                    </Button>
                </div>
            </div>
    )
}