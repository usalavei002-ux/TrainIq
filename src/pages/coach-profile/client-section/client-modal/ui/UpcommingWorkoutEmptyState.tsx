import { BicepsFlexed } from "lucide-react"

export default function UpcomingWorkoutEmptyState() {
    return (
        <div className="flex flex-col items-center justify-center gap-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                <BicepsFlexed
                    size={24}
                    className="text-gray-400"
                />
            </div>

            <div className="flex flex-col gap-1">
                <span className="font-medium text-gray-700">
                    No upcoming workouts
                </span>

                <span className="text-sm text-gray-400">
                    There are no workouts scheduled for this client.
                </span>
            </div>
        </div>
    )
}
