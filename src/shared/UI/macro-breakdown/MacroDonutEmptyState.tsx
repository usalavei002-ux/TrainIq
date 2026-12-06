import { ChartNoAxesColumn } from "lucide-react"

export default function MacroDonutEmptyState() {
    return (
        <div className="flex flex-col items-center justify-center gap-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                <ChartNoAxesColumn
                    size={24}
                    className="text-gray-400"
                />
            </div>

            <div className="flex flex-col gap-1">
                <span className="font-medium text-gray-700">
                    No nutrition data
                </span>

                <span className="text-sm text-gray-400">
                    Log meals to see your daily calorie and macro breakdown.
                </span>
            </div>
        </div>
    )
}
