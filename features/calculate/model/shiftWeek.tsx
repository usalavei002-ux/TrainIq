export function shiftWeek(current: number, offset: number): number {
  let result = current - offset

  while (result <= 0) {
    result += 6
  }

  return result
}