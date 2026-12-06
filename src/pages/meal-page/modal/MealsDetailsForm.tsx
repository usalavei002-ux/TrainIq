import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod'
import z from 'zod'
import FormSection from './FormSection';
import type { MealDetailsFormProps } from './MealDetailsForm.types';

export const MealDetailsScheme = z.object({
  grams: z.coerce.number().positive("Число должно быть больше 0"),
  notes: z.string().max(200, "Максимум 200 символов").optional(),
})

export type MealDetailsFormData =
  z.infer<typeof MealDetailsScheme>


export function MealDetailsForm({ addMealHandler, defaultValues, isEditMode }: MealDetailsFormProps) {

    const form = useForm({
      resolver: zodResolver(MealDetailsScheme),
      mode: "onBlur",
      defaultValues: {
        grams: defaultValues?.grams ?? '',
        notes: defaultValues?.notes ?? ''
      }
    })

    const { register, handleSubmit, formState: { errors }} = form
  
    const onSubmit = (data: MealDetailsFormData) => {
      addMealHandler(data)
    }
  
    return (
      <form onSubmit={handleSubmit(onSubmit)}>
        
        <FormSection title="Grams">
          <input 
          placeholder="Enter the product weight"
          className={`border w-full ${
            errors.grams ? "border-red-500" : "border-gray-300"
          }`}
          {...register("grams")} />
          {errors.grams?.message && (
            <span className="text-red-500 text-sm">{errors.grams.message}</span>
          )}
        </FormSection>
  
        <FormSection title="Notes">
          <input 
          placeholder="Description"
          className={`border w-full ${
            errors.notes ? "border-red-500" : "border-gray-300"
          }`}
          {...register("notes")} />
          {errors.notes?.message && (
            <span className="text-red-500 text-sm">{errors.notes.message}</span>
          )}
        </FormSection>
  
        <button type="submit">
          {isEditMode ? 'Save Meal': 'Add Meal'}
        </button>
  
      </form>
    )
  }

  //остановился тут