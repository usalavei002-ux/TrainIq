import { programm } from '@/src/entities/programm';
import { TrainData, Training } from '@/src/features/calculate-workout/types/index'
import { shiftWeek } from '@/src/features/calculate-workout/model/lib/shiftWeek';
import { getBlocks } from '@/src/features/calculate-workout/model/lib/getBlocks';
import { applyWeight } from '@/src/features/calculate-workout/model/lib/applyWeight';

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