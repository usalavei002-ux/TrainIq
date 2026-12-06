import { DraftWorkout } from "@/src/entities/workout/types"
import { DbWorkout } from "@/src/entities/workout/types"
import { ModalTypes } from "@/src/pages/calendar/Calendar"

export type ConfirmWorkoutProps = {
  userId: string,
    modalDate: string
    setModalDate: React.Dispatch<React.SetStateAction<string>>
  
    title: string
    setTitle: React.Dispatch<React.SetStateAction<string>>
  
    isEditMode: boolean
  
    workoutFromModal: DraftWorkout
  
    setIsOpen: React.Dispatch<React.SetStateAction<ModalTypes>>
  
    planNewWorkout: (data: DraftWorkout, userId: string) => Promise<DbWorkout | null>
    editWorkout: (data: DraftWorkout) => Promise<DbWorkout | null>

    setWorkoutFromDb: React.Dispatch<React.SetStateAction<DbWorkout | null>>
  }