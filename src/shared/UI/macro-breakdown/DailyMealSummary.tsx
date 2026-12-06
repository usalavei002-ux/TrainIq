import type { MealType } from "@/src/pages/meal-page/constants/mealTypes"
import type { MealsFromDb } from "@/src/entities/meal/types"
import type { LucideIcon } from "lucide-react"
import groupMealsByType from "@/src/entities/meal/lib/groupMealsByType"

import {
    Apple,
    CookingPot,
    Flame,
    Soup,
    Sun,
    Utensils,
} from "lucide-react"
import ClientMealCard from "@/src/widgets/coach-calendar/ui/ClientMealCard"
import { prepareDailyMealSummary } from "@/src/widgets/coach-calendar/model/prepareDailyMealSummary"
import MacroDonut from "./MacroDonut"
import countTotal from "@/src/pages/meal-page/lib/countTotal"
import { useMacroChart } from "@/src/entities/meal/lib/useMarcoChart"
import MacroDonutLegend from "./MacroDonutLegend"

const mealIcons: Record<MealType, LucideIcon> = {
    breakfest: Sun,
    second_breackfest: Apple,
    lunch: Soup,
    dinner: Utensils,
    snacks: Apple,
}

export default function DailyMealSummary({
    meals,
}: {
    meals: MealsFromDb[]
}) {

    const mealsByType = groupMealsByType(meals)
    const total = countTotal(meals)
    const {
        radius,
        strokeWidth,
        circumference,
        segments,
        accumulatedOffset,
    } = useMacroChart(total)
    const {mealData, totalCalories} = prepareDailyMealSummary(mealsByType)

    return (
        <div className="flex flex-row gap-2 w-full h-full">
            <div className="flex-1 flex flex-col gap-1.5">
                {mealData.map(({type, percentage, calories}) => {
                    const Icon = mealIcons[type]

                    return (
                        <ClientMealCard 
                        key={type}
                        calories={calories}
                        type={type}
                        percentage={percentage}
                        icon={Icon}
                    />
                    )
                })}



            </div>


            <div className="flex-1 flex flex-col gap-2">

                <div
                    className="
                        flex items-center
                        rounded-2xl
                        border border-border/50
                        bg-muted/20
                        p-3
                    "
                >

                    {/* Flame */}
                    <div className="flex flex-col items-center justify-center border-r border-border/80 pl-3 pr-4">
                        <Flame className="size-8 text-orange-400" />
                        <span> kcal</span>
                    </div>

                    {/* Calories */}
                    <div className="flex-1 w-full flex items-center gap-3 px-3">

                        <div className="min-w-0 flex flex-col items-center">
                            <div className="flex items-baseline gap-1.5">
                                <span className="text-3xl font-bold leading-none tracking-tight">
                                    {totalCalories} 
                                </span>

                                <span className="text-xs font-medium text-muted-foreground">
                                    / 2000
                                </span>
                            </div>

                            <div className="mt-2 h-1.5 w-32 overflow-hidden rounded-full bg-muted">
                                <div
                                    className="h-full rounded-full bg-orange-400"
                                    style={{
                                        width: `${Math.min(
                                            (totalCalories / 2000) * 100,
                                            100
                                        )}%`,
                                    }}
                                />
                            </div>
                        </div>
                    </div>


                    {/* Meals */}
                    <div className="flex items-baseline gap-2 border-l border-border/80 px-3">
                        <span className="text-5xl font-bold leading-none tracking-tight">
                            {mealsByType.size}
                        </span>

                        <span className="text-xs font-medium text-muted-foreground">
                            Meals
                        </span>
                    </div>
                </div>
                <div className="flex items-center rounded-2xl border border-border/50 bg-muted/20 ">
                    <MacroDonut 
                            radius={radius}
                            strokeWidth={strokeWidth}
                            segments={segments}
                            circumference={circumference}
                            calories={totalCalories}
                            accumulatedOffset={accumulatedOffset}
                        />
                    <MacroDonutLegend segments={segments}/>
                </div>
            </div>


        </div>
    )
}