import { WeekPeacker } from './week-peacker/WeekPeacker'
import DailyOverview from "@/src/pages/meal-page/daily-overview/DailyOverview"
import MealModal from "@/src/pages/meal-page/modal/MealModal"
import MealCard from "@/src/pages/meal-page/meal-card/MealCard"
import { mealTypes } from "@/src/pages/meal-page/constants/mealTypes"
import type { MealPageProps } from "./MealPage.types"
import Loader from "@/src/shared/UI/Loader"

export default function MealPage({
    currentWeekDate, 
    setCurrentWeekDate, 
    selectedDate, 
    setSelectedDate, 
    today,
    mealItems,
    setSelectedMealType,
    handleEditMeal,
    setMealItems,
    selectedMealType,
    closeModal,
    editingMeal,
    refreshing,
    userId,
}: MealPageProps) {
    return (
        <div className="min-h-screen page-bg flex flex-col justify-center items-center">
            <div className="w-full max-w-5xl p-6">
                <WeekPeacker 
                    currentWeekDate={currentWeekDate} 
                    setCurrentWeekDate={setCurrentWeekDate} 
                    selectedDate={selectedDate} 
                    setSelectedDate={setSelectedDate} 
                    today={today}
                />
            </div>

            <div className="w-full max-w-5xl p-6">
                <DailyOverview mealItems={mealItems}/>
            </div>

            <div className="flex flex-col w-full max-w-5xl gap-2 p-6">
                {
                    mealTypes.map((m) => (
                        <MealCard 
                            key={m.type} 
                            title={m.title} 
                            Icon={m.Icon} 
                            setSelectedMealType={setSelectedMealType} 
                            type={m.type} 
                            mealItems={mealItems} 
                            onEditMeal={handleEditMeal} 
                            setMealItems={setMealItems}
                        />
                    ))
                }
            </div>

            {
                selectedMealType && 
                        <MealModal 
                            userId={userId}
                            onClose={closeModal} 
                            meal={editingMeal} 
                            selectedMealType={selectedMealType} 
                            setSelectedMealType={setSelectedMealType} 
                            selectedDate={selectedDate} 
                            setMealItem={setMealItems}
                        />
            }
            {refreshing && <Loader />}
        </div>
    )
}

// разобраться с папками и структурой!!!