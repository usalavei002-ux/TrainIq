import { Utensils } from "lucide-react"

export default function DailyMealSummaryEmptyState() {
    return (
        <div className="flex flex-col min-h-[80px] items-center justify-center gap-3 text-center ">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                <Utensils
                    size={24}
                    className="text-gray-400"
                />
            </div>

            <div className="flex flex-col gap-1">
                <span className="font-medium text-gray-700">
                    No meals logged
                </span>

                <span className="text-sm text-gray-400">
                    Add meals to see your daily calorie distribution.
                </span>
            </div>
        </div>
    )
}

