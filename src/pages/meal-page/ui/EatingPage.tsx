"use client"

import { useEffect, useState } from "react"
import { getMealByDate } from "@/src/entities/meal/model/meal.repo"
import { MealsFromDb } from "@/src/entities/meal/types"
import MealPageSkeleton from "@/src/pages/meal-page/MealPageSkeleton"
import "react-day-picker/style.css"
import MealPage from "@/src/pages/meal-page/MealPage"
import { MealType } from "@/src/pages/meal-page/constants/mealTypes"

export default function EatingPage({userId}:{userId: string}) {

    const [today] = useState(new Date())
    const [currentWeekDate, setCurrentWeekDate] = useState<Date>(today)
    const [selectedDate, setSelectedDate] = useState(today)
    const [selectedMealType, setSelectedMealType] = useState<MealType | null>(null)


    const [mealItems, setMealItems] = useState<MealsFromDb[]>([])
    const [editingMeal, setEditingMeal] = useState<MealsFromDb | null>(null)

    const [refreshing, setRefreshing] = useState(false)
    const [isInitialLoading, setIsInitialLoading] = useState(true)

    const closeModal = () => {
        setSelectedMealType(null)
        setEditingMeal(null)
    }

    const handleEditMeal = (meal: MealsFromDb) => {
        setEditingMeal(meal)
        setSelectedMealType(meal.type)
    }

    useEffect(() => {
        async function loadMeals() {
            if (!isInitialLoading) {
                setRefreshing(true)
            }
            
            try {
                const meals = await getMealByDate(userId, selectedDate) 
                setMealItems(meals ?? [])
            } catch (error) {
                console.log(error)
            } finally {
                if (isInitialLoading) {
                    setIsInitialLoading(false)
                }
                setRefreshing(false)
            }
        }
        loadMeals()
    }, [selectedDate])

    return isInitialLoading ? (
        <MealPageSkeleton />
    ) : (
        <MealPage 
        userId={userId}
        currentWeekDate={currentWeekDate}
        setCurrentWeekDate={setCurrentWeekDate}
        selectedDate={selectedDate} 
        setSelectedDate={setSelectedDate}
        today={today}
        mealItems={mealItems}
        setSelectedMealType={setSelectedMealType}
        handleEditMeal={handleEditMeal}
        setMealItems={setMealItems}
        selectedMealType={selectedMealType}
        closeModal={closeModal}
        editingMeal={editingMeal}
        refreshing={refreshing}
        />
    )

}