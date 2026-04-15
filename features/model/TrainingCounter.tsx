import programm from '@/constants/programm.json'
import { TrainData, Training } from '@/entities/train/types'
import { shiftWeek } from '../calculate/model/shiftWeek'
import { getBlocks } from '../calculate/model/getBlocks'
import { applyWeight } from '../calculate/model/applyWeight'

export function Calculate (trainData: TrainData): Training | null {

    const week = Number(trainData.week)
    const day = Number(trainData.day)

    const squatBlocks = getBlocks(programm, week, day)

    const benchBlocks = getBlocks(
        programm,
        shiftWeek(week, 1),
        day
    )

     const deadliftBlocks = getBlocks(
        programm,
        shiftWeek(week, 2),
        day
    )

    const result = {
        blocks: squatBlocks,
        squat: applyWeight(squatBlocks, trainData.weight.squat),
        bench: applyWeight(benchBlocks, trainData.weight.bench),
        deadlift: applyWeight(deadliftBlocks, trainData.weight.deadlift),
    }

    return result
}