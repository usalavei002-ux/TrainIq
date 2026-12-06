import { DbSets, SetBlock } from "@/entities/workout/types/index"

export function setsToBlocks(sets: DbSets[]): SetBlock[] {
  const sorted = [...sets].sort((a, b) => a.order - b.order)

  const grouped: Record<string, SetBlock> = {}

  for (const set of sorted) {
    const key = `${set.weight}-${set.reps}`

    if (!grouped[key]) {
      grouped[key] = {
        weight: set.weight,
        reps: set.reps,
        sets: 0,
      }
    }

    grouped[key].sets += 1
  }

  return Object.values(grouped)
}