import { History } from "lucide-react"

export default function RecentWorkoutsEmptyState() {
    return (
        <div className="flex flex-col items-center justify-center gap-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                <History
                    size={24}
                    className="text-gray-400"
                />
            </div>

            <div className="flex flex-col gap-1">
                <span className="font-medium text-gray-700">
                    No recent workouts
                </span>

                <span className="text-sm text-gray-400">
                    There are no completed workouts for this client yet.
                </span>
            </div>
        </div>
    )
}
