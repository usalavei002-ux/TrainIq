import type { NutritionPreviewProps } from "./NutritionPreview.types"
import { macros } from "@/src/entities/meal/constatnts/macros"
import MacrosInfoCard from "@/src/pages/meal-page/modal/MacrosInfoCard"
import { Info } from "lucide-react"
import { NUTRITION_PREVIEW } from "./NutritionPreview.constants"

export default function NutritionPreview({
    selectedFood
}: NutritionPreviewProps) {
    return (
        <div>
                <div>
            
                <div className="flex flex-row">
                    {macros.map((m) => 
                        <div key={m.key} className="flex flex-1 justify-center items-center border h-35">
                            <MacrosInfoCard value={selectedFood.nutriments[m.key]} color={m.colorTailwind} label={m.label}/>
                        </div>
                    )}
                </div>

                <div className="flex flex-row gap-2 pt-2">
                    <Info color="orange"/>
                    <p>{NUTRITION_PREVIEW.footer}</p>
                </div>

            </div>

        </div>
    )
}