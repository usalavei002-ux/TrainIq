import Image from "next/image"
import { MealsFromDb } from "@/src/entities/meal/types"
import { Ellipsis, Trash } from "lucide-react"
import { deleteMeal } from "@/src/entities/meal/model/meal.repo"
import calculateNutrients from "@/src/pages/meal-page/product-card/calculateNutrients"
import { showToast } from "@/src/shared/lib/toast/show-toast"

export default function ProductCard({ 
    item, 
    onEdit, 
    id, 
    setMealItems 
}: { item: MealsFromDb,  onEdit: (meal: MealsFromDb) => void , id: string, setMealItems: React.Dispatch<React.SetStateAction<MealsFromDb[]>>}) {
    
    const handleDeleteMeal = async (id: string) => {
        try {
            await deleteMeal(id)
            setMealItems(prev =>
                prev.filter(meal => meal.id !== id)
            )
            showToast({
                type: 'success',
                header: 'Success',
                description: 's'
            })
        } catch (e) {
            console.log(e)
            showToast({
                type: 'error',
                header: 'Error',
                description: 's'
            })
        }
    }

    //prop drilling
    
    return (
        <div className="grid grid-cols-[48px_1fr_80px_80px_80px_80px_100px] items-center border-b py-3 gap-2">
            <Image
                src={item.image_url}
                alt={item.food_name}
                width={48}
                height={48}
            />

            <div className="flex flex-col">
                <span className="font-semibold">{item.food_name}</span>
                <span className="text-sm text-gray-500 italic">
                    {item.grams} grams
                </span>
            </div>

            <div className="text-center">
                <div className="font-semibold">
                    {calculateNutrients(item.snap_calories, item.grams)}
                </div>
                <div className="text-xs text-gray-500">kcal</div>
            </div>

            <div className="text-center">
                <div className="font-semibold">
                    {calculateNutrients(item.snap_proteins, item.grams)}
                </div>
                <div className="text-xs text-gray-500">protein</div>
            </div>

            <div className="text-center">
                <div className="font-semibold">
                    {calculateNutrients(item.snap_fats, item.grams)}
                </div>
                <div className="text-xs text-gray-500">fat</div>
            </div>

            <div className="text-center">
                <div className="font-semibold">
                    {calculateNutrients(item.snap_carbohydrates, item.grams)}
                </div>
                <div className="text-xs text-gray-500">carbs</div>
            </div>

            <div className="flex justify-center gap-2">
                <button 
                    className="
                        transition-all
                        duration-200
                        hover:scale-110
                        hover:text-red-500
                        cursor-pointer
                    "
                    onClick={() => handleDeleteMeal(id)}
                    > 
                    <Trash /> 
                </button>
                <button
                    className="
                        transition-all
                        duration-200
                        hover:scale-110
                        hover:text-violet-500
                        cursor-pointer
                    "
                    onClick={() => onEdit(item)}>
                    <Ellipsis />
                </button>
            </div>
        </div>
    )
}