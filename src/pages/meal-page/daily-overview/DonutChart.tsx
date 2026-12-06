import { nutritionRules } from "../../../entities/meal/constatnts/nutritionRules"
import InsightCard from "../insights/InsightCard"
import { typeStyleConfig } from "../../../entities/meal/constatnts/typeStyleConfig"
import { TotalMacros } from "../lib/countTotal.types"
import MacroDonutEmptyState from "@/src/shared/UI/macro-breakdown/MacroDonutEmptyState"
import MacroDonut from "@/src/shared/UI/macro-breakdown/MacroDonut"
import MacroDonutLegend from "@/src/shared/UI/macro-breakdown/MacroDonutLegend"
import { useMacroChart } from "@/src/entities/meal/lib/useMarcoChart"

export default function DonutChart({macrosValue}: {macrosValue: TotalMacros}) {

    const {
        radius,
        strokeWidth,
        circumference,
        calories,
        segments,
        accumulatedOffset,
        macrosTotal,
    } = useMacroChart(macrosValue)

    const insights = nutritionRules 
        .filter(rule => rule.condition(macrosValue))
        .map(rule => rule.insight)

    return (
        <>
            {macrosTotal === 0 ? (
                <div className="flex w-full">
                    <MacroDonutEmptyState />

                    <div className="w-px bg-gray-300 my-6" />

                    <div className="flex flex-1 py-3 px-3 flex-col">
                        <span className="pl-2">Nutrition Insights</span>
                        <div className="flex-1 flex items-center justify-center text-center">
                            Start logging your meals to recieve daily nutrition insights and recomendations
                        </div>
                    </div>
                </div>

            ) : (
                <div className="flex w-full">
    
                    {/* LEFT SIDE */}
                    <div className="flex flex-1 items-center gap-0">
                        <MacroDonut 
                            radius={radius}
                            strokeWidth={strokeWidth}
                            segments={segments}
                            circumference={circumference}
                            calories={calories}
                            accumulatedOffset={accumulatedOffset}
                        />
    
                        <MacroDonutLegend segments={segments}/>
                    </div>

                    <div className="w-px bg-gray-300 my-6" />
    
                    {/* RIGHT SIDE */}
                    <div className="flex flex-1 py-3 px-3 flex-col">
                        <span className="pl-2">Nutrition Insights</span>
                        <div className="flex flex-col items-center justify-center w-full p-5 gap-2">
                        {insights.map(i => {
                            const style = typeStyleConfig[i.type]
                            return (
                                <InsightCard key={i.id} Icon={style.icon} message={i.message} color={style.color}/>
                            )})}
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}