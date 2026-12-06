"use client"

import { WorkoutFormProps } from "./WorkoutForm.types"
import { InputField } from "@/src/shared/UI"


export default function WorkoutForm({
    onSubmit,
    form,
    fieldArray
}: WorkoutFormProps) {

    const {handleSubmit, register, formState,} = form
    const {remove, append} = fieldArray

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="p-6 space-y-4 border-r">

                <InputField 
                    label="Exercise"
                    error={formState.errors.exercise?.message}
                    {...register("exercise")}
                />

                <div className="space-y-3">
                    {fieldArray.fields.map((field, i) => (
                    <div key={field.id} className="border p-3 rounded-md space-y-2">
                        
                        <InputField
                        label="Weight"
                        error={formState.errors.blocks?.[i]?.weight?.message}
                        {...register(`blocks.${i}.weight`)}
                        />

                        <InputField 
                            label="Reps"
                            error={formState.errors.blocks?.[i]?.reps?.message}
                            {...register(`blocks.${i}.reps`)}
                        />

                        <InputField 
                            label="Sets"
                            error={formState.errors.blocks?.[i]?.sets?.message}
                            {...register(`blocks.${i}.sets`)}
                        />

                        {i !== 0 && (
                        <button
                            type="button"
                            onClick={() => remove(i)}
                            className="text-red-500 text-sm"
                        >
                            delete
                        </button>
                        )}
                    </div>
                    ))}
                </div>

                <div className="flex justify-center pt-2">
                    <button
                        type="button"
                        onClick={() =>
                            append({
                              weight: undefined,
                              reps: undefined,
                              sets: undefined,
                            })
                          }
                        className="bg-gray-200 text-sm px-4 py-2 rounded-md hover:bg-gray-300"
                    >
                        + Add Block
                    </button>
                </div>

                <div className="flex justify-center pt-2">
                    <button
                        type="submit"
                        className="bg-blue-600 text-white text-sm px-4 py-2 rounded-md hover:bg-blue-700 cursor-pointer"
                    >
                        Confirm Exercise
                    </button>
                </div>
            </div>
        </form>
    )
}

