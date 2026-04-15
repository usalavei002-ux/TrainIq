export type BaseBlock = {
  sets: number
  reps: number
  percent: number
}

type Block = BaseBlock & {
  weight: number
}

export type Training = {
  blocks: BaseBlock[]
  squat: Block[]
  bench: Block[]
  deadlift: Block[]
}

export type WorkoutProps = {
    training: Block[],
    exercise: string,
}

export type TrainData = {
    week: number,
    day: string,
    weight: {
        squat: number
        bench: number
        deadlift: number
    }
}

export type SetTrainingProps = {
  setTraining: React.Dispatch<React.SetStateAction<Training | null>>
}

export type TrainingDay = {
  id: string
  day: number
  blocks: BaseBlock[]
}

export type Week = {
  week: string
  trainings: TrainingDay[]
}

export type Program = {
  WEEKS: {
    week: number
    trainings: {
      day: number
      blocks: {
        sets: number
        reps: number
        percent: number
      }[]
    }[]
  }[]
}

