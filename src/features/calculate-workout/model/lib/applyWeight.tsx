import { BaseBlock } from "./types/index"

export function applyWeight(blocks: BaseBlock[], weight: number) {
  return blocks.map(b => ({
    ...b,
    weight: Math.floor(weight * b.percent)
  }))
}