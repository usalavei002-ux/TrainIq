export type BaseBlock = {
    sets: number
    reps: number
    percent: number
  }

export type Block = BaseBlock & {
    weight: number
  }

export type Training = {
    blocks: BaseBlock[]
    squat: Block[]
    bench: Block[]
    deadlift: Block[]
  }

export type SetTrainingProps = {
    setTraining: React.Dispatch<React.SetStateAction<Training | null>>
  }

export type TrainData = {
    week: number
    day: number
    weight: {
      squat: number
      bench: number
      deadlift: number
    }
  }