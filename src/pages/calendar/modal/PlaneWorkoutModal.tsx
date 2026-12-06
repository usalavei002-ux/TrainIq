"use client"

import { useState } from "react"
import { ModalProps } from "./PlaneWorkoutModal.types"
import { DraftWorkout } from '@/src/entities/workout/types'
import planNewWorkout from "@/src/features/plane-workout/action/planeNewWorkout"
import editWorkout from "@/src/features/edit-workout/action/editWorkout"
import { format } from "date-fns"
import { useWorkoutModal } from "./useWorkoutModal"
import { setsToBlocks } from "@/src/features/edit-workout/utils/setsToBlocks"
import WorkoutForm from "@/src/pages/calendar/modal/workout-form/WorkoutForm"
import WorkoutPlan from "@/src/features/plane-workout/workout-plan/WorkoutPlan"
import ConfirmWorkout from "@/src/features/plane-workout/confirm-workout/ConfirmWorkout"
import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { WorkoutFormInput, WorkoutSchema } from "../modal/workout-form/WorkoutForm.scheme"
import { WorkoutExercise } from "./PlaneWorkoutModal.types"
import { PLANE_WORKOUT_MODAL } from "./PlaneWorkoutModal.constants"
import { deleteWorkoutFromDb } from "@/src/features/delete-workout/deleteWorkout.repo"
import { showUndoToast } from "@/src/shared/lib/toast/undo-toast/showUndoToast"
import doneWorkoutAction from "@/src/features/done-workout/action/doneWorkout.action"
import WorkoutStatusBadge from "@/src/entities/workout/ui/WorkoutStatusBadge"


export default function PlaneWorkoutModal({setIsOpen, date, workout, setWorkoutFromDb, userId}: ModalProps) {
    const safeDate = date ?? new Date()
    const [modalDate, setModalDate] = useState<string>(format(safeDate, "yyyy-MM-dd"))

    const emptyWorkout: DraftWorkout = {
        id: null,
        date: "",
        status: "planned",
        title: "",
        exercises: [],
    }

    const [workoutFromModal, setWorkoutFromModal] = useState<DraftWorkout>(workout ?? emptyWorkout)

    const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null)
    
    const {
        title,
        setTitle,
        addOrUpdateExercise,
    } = useWorkoutModal({
        workoutFromModal,
        setWorkout: setWorkoutFromModal,
        initialDate: modalDate,
        selectedExerciseId,
        setSelectedExerciseId})

    const form = useForm<WorkoutFormInput>({
            resolver: zodResolver(WorkoutSchema),
            mode: "onBlur",
            defaultValues: {
              exercise: "",
              blocks: [
                {
                  weight: '',
                  reps: '',
                  sets: '',
                },
              ],
            },
          })

    const {
        reset
    } = form

    const onWorkoutFormSubmit = (data: WorkoutFormInput) => {
        console.log(data)
        const parsed = WorkoutSchema.parse(data)
        addOrUpdateExercise(parsed)
        reset({
            exercise: "",
            blocks: [
              {
                weight: "",
                reps: "",
                sets: "",
              },
            ],
          })
      }

      const fieldArray = useFieldArray({
        control: form.control,
        name: "blocks",
      })

      

      const selectExercise = (exercise: WorkoutExercise) => {
        setSelectedExerciseId(exercise.id)
      
        form.setValue("exercise", exercise.name)
      
        fieldArray.replace(
          setsToBlocks(exercise.sets)
        )
      }

    const isEditMode = !!workoutFromModal.id



      const deleteWorkoutHadnler = async () => {
        await deleteWorkoutFromDb(workout!.id)
        setIsOpen(null)
        setWorkoutFromDb(null)
      }

      const markAsDone = async (id: string) => {
        const workout = await doneWorkoutAction(id, 'done', modalDate)
      
        showUndoToast({
          header: `${PLANE_WORKOUT_MODAL.undoToast.header}`,
          description: `${PLANE_WORKOUT_MODAL.undoToast.description}`,
          actionLabel: `${PLANE_WORKOUT_MODAL.undoToast.undoBtn}`,
          onUndo: async () => {
            const workout = await doneWorkoutAction(id, "planned", modalDate)
            setWorkoutFromDb(workout)
            
          },
        })

        setWorkoutFromDb(workout)

        setIsOpen(null)
      }
    return (
        <div 
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setIsOpen(null)}
        >
            <div 
                className="bg-white w-[900px] max-h-[90vh] rounded-xl shadow-lg overflow-y-auto"
                onClick={(e) => e.stopPropagation()}  
            >
<div className="flex items-center justify-between px-6 py-4 border-b">
  <div className="flex items-center gap-3">
    <h2 className="text-lg font-semibold">
      {PLANE_WORKOUT_MODAL.workout}
    </h2>

    {workout && (
      <WorkoutStatusBadge status={workout.status}/>
    )}
  </div>



  <div className="flex items-center gap-3">
    {workout && (
          <button 
          className="
              px-4 py-2 text-sm font-medium
              rounded-lg
              border border-indigo-500/70
              bg-white/20
              backdrop-blur-lg
              text-black
              shadow-sm
              transition-all duration-200
              hover:bg-indigo-50
              hover:border-indigo-600
              hover:scale-[1.02]
              cursor-pointer
            "
            onClick={deleteWorkoutHadnler}
          >
            delete workout
          </button>
    )}


      {workout && workout.status === 'planned' && (
                            <button
                                className="
                                px-4 py-2 text-sm font-medium
                                rounded-lg
                                border border-indigo-500/70
                                bg-white/20
                                backdrop-blur-lg
                                text-black
                                shadow-sm
                                transition-all duration-200
                                hover:bg-indigo-50
                                hover:border-indigo-600
                                hover:scale-[1.02]
                                cursor-pointer
                                "
                                onClick={() => markAsDone(workout.id)}
                            >
                                {PLANE_WORKOUT_MODAL.update_status_btn}
                            </button>
                        )}
    

    <button
      onClick={() => setIsOpen(null)}
      className="
        h-8 w-8
        flex items-center justify-center
        rounded-md
        text-gray-400
        hover:bg-gray-100
        hover:text-black
        transition-colors
      "
    >
      ✕
    </button>
  </div>
</div>

                <div className="grid grid-cols-2">

                    <WorkoutForm 
                        onSubmit={onWorkoutFormSubmit}
                        form={form}
                        fieldArray={fieldArray}
                    />

                    <div className="space-y-4">

                        <WorkoutPlan
                            workout={workoutFromModal}
                            selectedExerciseId={selectedExerciseId}
                            setSelectedExerciseId={setSelectedExerciseId}
                            setsToBlocks={setsToBlocks}
                            selectExercise={selectExercise}
                        />

                        <ConfirmWorkout 
                            userId={userId}
                            modalDate={modalDate} 
                            setModalDate={setModalDate} 
                            title={title} 
                            setTitle={setTitle} 
                            isEditMode={isEditMode} 
                            workoutFromModal={workoutFromModal} 
                            setIsOpen={setIsOpen} 
                            planNewWorkout={planNewWorkout} 
                            editWorkout={editWorkout}
                            setWorkoutFromDb={setWorkoutFromDb}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}