'use client'

import { useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import z from "zod"
import { ConfirmWorkoutScheme } from "./ConfirmWorkout.scheme"
import { ConfirmWorkoutProps } from "./ConfirmWorkout.types"
import { showToast } from "@/src/shared/lib/toast/show-toast"

export default function ConfirmWorkout({
  userId,
    title,
  isEditMode,
  workoutFromModal,
  setIsOpen,
  planNewWorkout,
  editWorkout,
  setWorkoutFromDb,
}: ConfirmWorkoutProps) {

    console.log('userId in ConfirmWorkout', userId)

    const form = useForm({
        resolver: zodResolver(ConfirmWorkoutScheme),
        mode: 'onBlur',
        defaultValues: {
            date: workoutFromModal.date ?? new Date(),
            title: title ?? '',
        }
    })

    const { register, handleSubmit, formState: { errors }} = form

    async function onSubmit(data: z.infer<typeof ConfirmWorkoutScheme>) {
        const workoutToSave = {
            ...workoutFromModal,
            date: data.date,
            title: data.title,
        }
        if (isEditMode) {
            try {
                const createdWorkout = await editWorkout(workoutToSave)
                showToast({
                    type: 'success',
                    header: 'Success',
                    description: '123'
                })
                setWorkoutFromDb(createdWorkout)
            } catch (e) {
                console.log(e)
                showToast({
                    type: 'error',
                    header: 'Error',
                    description: '321'
                })
            }
        } else {
            try {
                const createdWorkout = await planNewWorkout(workoutToSave, userId)
                showToast({
                    type: 'success',
                    header: 'Success',
                    description: '123'
                })
                setWorkoutFromDb(createdWorkout)
            } catch (e) {
                console.log(e)
                showToast({
                    type: 'error',
                    header: 'Error',
                    description: '321'
                })
            }
            
        }
        setIsOpen(null)
    }

    return (
        <form 
            className="p-6 border-t space-y-4"
            onSubmit={handleSubmit(onSubmit)}
        >
            <div>
                <label
                    htmlFor="date"
                    className="block text-sm text-gray-500 mb-1"
                >
                    Date
                </label>
                <input 
                    type="date"
                    className={`border w-full rounded-md px-2 ${
                        errors.date ? "border-red-500" : "border-gray-300"
                    }`}
                    {...register("date")} 
                />
                {errors.date?.message && (
                    <span className="text-red-500 text-sm">{errors.date.message}</span>
                )}
            </div>
        
            <div>
                <label
                    htmlFor="title"
                    className={`${errors.title ? 'text-red-500' : 'text-gray-500'}`}
                >
                    Workout title
                </label>
                <input
                    type="text"
                    className={`border w-full rounded-md px-2 ${
                        errors.title ? "border-red-500" : "border-gray-300"
                    }`}
                    {...register('title')}
                />

            </div>

            <div className="flex justify-center gap-3 pt-2">
                <button
                    type="button"
                    onClick={() => setIsOpen(null)}
                    className="px-4 py-2 text-sm rounded-md border"
                >
                    Cancel
                </button>
        
                <button
                    
                    type="submit"
                    className="px-4 py-2 text-sm rounded-md bg-blue-600 text-white disabled:bg-gray-300"
                >
                    Save
                </button>
            </div>
        
        </form>
    )
}