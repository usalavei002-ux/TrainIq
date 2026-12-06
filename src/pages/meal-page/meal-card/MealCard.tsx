import ProductCard from "../product-card/ProductCard"
import countTotal from "../lib/countTotal"
import roundMacro from "@/src/pages/meal-page/meal-card/roundMacro"
import { MealCardProps } from "./MealCard.types"

export default function MealCard({
    title,
    Icon,
    setSelectedMealType,
    type,
    mealItems,
    onEditMeal,
    setMealItems,
}: MealCardProps) {
    const mealType = mealItems.filter(i => i.type === type)
    const total = countTotal(mealType)

    return (
        <div>
            <div className="bg-white rounded-t-xl shadow-lg p-3">
                <div className="grid grid-cols-[48px_1fr_80px_80px_80px_80px_100px] items-center gap-2">
                    <div className="col-span-2 flex items-center gap-2">
                        <Icon />
                        <span className="font-semibold">{title}</span>
                    </div>

                    {mealType.length > 0 ? (
                        <div className="col-span-4 grid grid-cols-4" >
                                            <div className="text-center">
                                            <div className="font-semibold">
                                                {roundMacro(total["energy-kcal"])}
                                            </div>
                                            <div className="text-xs text-gray-500">kcal</div>
                                        </div>
                    
                                        <div className="text-center">
                                            <div className="font-semibold">
                                                {roundMacro(total.proteins)}
                                            </div>
                                            <div className="text-xs text-gray-500">protein</div>
                                        </div>
                    
                                        <div className="text-center">
                                            <div className="font-semibold">
                                                {roundMacro(total.fat)}
                                            </div>
                                            <div className="text-xs text-gray-500">fat</div>
                                        </div>
                    
                                        <div className="text-center">
                                            <div className="font-semibold">
                                                {roundMacro(total.carbohydrates)}
                                            </div>
                                            <div className="text-xs text-gray-500">carbs</div>
                                        </div>   
                                        </div>
                    ) : (
                        <div className="col-span-4" />
                    )}

                    <div className="flex justify-end">
                        <button
                            onClick={() => setSelectedMealType(type)}
                        >
                            Add food
                        </button>
                    </div>
                </div>
            </div>

            {mealType.length > 0 && (
                <div className="bg-white/10 backdrop-blur-md border rounded-b-2xl p-4">
                    {mealType.map(m => (
                        <ProductCard
                            key={m.id}
                            id={m.id}
                            item={m}
                            onEdit={onEditMeal}
                            setMealItems={setMealItems}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}