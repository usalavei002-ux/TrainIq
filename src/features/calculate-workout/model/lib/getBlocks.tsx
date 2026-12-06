import { Program } from "@/entities/program/types/index"
import { BaseBlock } from "./types/index"

export function getBlocks(
  program: Program,
  weekNumber: number,
  day: number
): BaseBlock[] {
  const week = program.weeks.find(w => Number(w.week) === weekNumber)

  if (!week) {
    throw new Error(`Week ${weekNumber} not found`)
  }

  const trainingDay = week.trainings.find(d => d.day === day)

  if (!trainingDay) {
    throw new Error(`Day ${day} not found in week ${weekNumber}`)
  }

  return trainingDay.blocks
}