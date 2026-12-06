import MacroRing from "@/src/pages/meal-page/daily-overview/MacroRing"
import { macros } from "@/src/entities/meal/constatnts/macros"
import countTotal from "@/src/pages/meal-page/lib/countTotal"
import { MealsFromDb } from "@/src/entities/meal/types"
import DonutChart from "@/src/pages/meal-page/daily-overview/DonutChart"
import { Fragment } from "react"

export default function DailyOverview({mealItems}: {mealItems: MealsFromDb[]}) {

    const total = countTotal(mealItems)
    
    return (
        <div className="bg-white ">
            <div className=" flex flex-row justify-between p-3">
                <h2>
                    Daily Overview
                </h2>

                <button>Edit Goals</button>
            </div>

            <div className="flex flex-row p-3 border m-3">
                {macros.map((i, index) => (
                    <Fragment key={i.key}>
                        <div className="flex flex-1 justify-center">
                            <MacroRing
                                value={total[i.key]}
                                color={i.colorHex}
                                label={i.label}
                                goal={i.goal}
                            />
                        </div>

                        {index < macros.length - 1 && (
                            <div className="w-px h-24 bg-gray-300" />
                        )}
                    </Fragment>
                ))}
            </div>

            <div>
                <DonutChart macrosValue={total}/>
            </div>
        </div>
    )
}