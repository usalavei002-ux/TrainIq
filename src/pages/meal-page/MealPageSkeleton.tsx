import { WeekPeackerSkeleton } from "./week-peacker"
import { DailyOwerviewSkeleton } from "./daily-overview"
import { MealCardSkeleton } from "./meal-card"

export default function MealPageSkeleton() {
    return (
        <div className="min-h-screen page-bg flex flex-col items-center">

            <div className="w-full max-w-5xl p-6">
                <WeekPeackerSkeleton />
            </div>

            <div className="w-full max-w-5xl p-6">
                <DailyOwerviewSkeleton />
            </div>

            <div className="w-full max-w-5xl p-6 flex flex-col gap-2">
                <MealCardSkeleton />
                <MealCardSkeleton />
                <MealCardSkeleton />
                <MealCardSkeleton />
            </div>

        </div>
    )
}