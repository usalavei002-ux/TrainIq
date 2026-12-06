"use client"

import useFoodSearch from "../../../features/create-meal/model/useFoodSearch"
import { ChefHat, Search } from 'lucide-react'
import { useState, useEffect } from "react"
import type { CleanFood } from "@/src/features/create-meal/model/lib"
import addMeal from "../../../features/create-meal/action/createMeal"
import { MealModalProps } from "./MealModal.types"
import FormSection from './FormSection'
import SearchFoodUi from "@/src/pages/meal-page/modal/SearchFoodUi"
import NutritionPreview from "@/src/pages/meal-page/modal/NutritionPreview"
import { MealDetailsForm } from "./MealsDetailsForm"
import type { MealDetailsFormData } from "@/src/pages/meal-page/modal/MealsDetailsForm"
import { MEAL_MODAL } from "./MealModal.constants"
import { showToast } from "@/src/shared/lib/toast/show-toast"


export default function MealModal({selectedMealType, setSelectedMealType, selectedDate, setMealItem, meal, onClose, userId}: MealModalProps) {
    const { setQuery, isLoading, products, setProducts, inputValue, setInputValue} = useFoodSearch()
    const [selectedFood, setSelectedFood] = useState<CleanFood | null>(null)

    const addMealHandler = async (data: MealDetailsFormData) => {
        try {
            const product = await addMeal({
                selectedFood, 
                type: selectedMealType, 
                date: selectedDate, 
                grams: data.grams, 
                notes:data.notes
            },
        userId)
            setMealItem(prev => [...prev, product])
            showToast({
                type: 'success',
                header: 'Success',
                description: 'Ghbtv gbob lj,fdkty'
            })
        } catch (e) {
            console.log(e)
            showToast({
                type: 'error',
                header: 'Error',
                description: 'Oops... Something went wrong'
            })
        } finally {
            setSelectedMealType(null)
        }
    }

    const isEditMode = meal !== null

    useEffect(() => {
        if (!meal) return
        
        setInputValue(String(meal.food_name))
    }, [meal])


    return ( 
        <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center"
            onClick={() => {
                setSelectedMealType(null)
                setInputValue('')
                onClose()
            }}
        >
            <div 
                className="bg-white w-[900px] h-[550px] rounded-xl shadow-lg overflow-y-auto"
                onClick={(e) => e.stopPropagation()}  
            >
                <div className="flex flex-row gap-2">
                    <div>
                        <ChefHat color="purple" size={50}/>
                    </div>
                    <div className="flex flex-col">
                        <h1>{MEAL_MODAL.header.hero}</h1>
                        <p>{MEAL_MODAL.header.paragraf}</p>
                    </div>

                </div>

                <FormSection 
                    title='Food'
                >
                    <SearchFoodUi 
                        inputValue={inputValue}
                        setInputValue={setInputValue}
                        products={products}
                        setProducts={setProducts}
                        setSelectedFood={setSelectedFood}
                        setQuery={setQuery}
                        isLoading={isLoading}
                    />
                </FormSection>

                {
                    selectedFood && (
                        
                    <FormSection 
                        title="Nutritional Information"
                    >
                        <NutritionPreview 
                            selectedFood={selectedFood}
                        />
                    </FormSection>
                    )
                }

                <MealDetailsForm
                addMealHandler={addMealHandler}
                defaultValues={{
                    grams: meal?.grams ?? "",
                    notes: meal?.notes ?? "",
                }}
                isEditMode={isEditMode}
                
                />
            </div>
        </div>
    )
}

// прочитать про abortController 