import { startOfWeek, addDays, endOfWeek } from 'date-fns'

export default function generateWeekByDate(date: Date) {
    const weekStart = startOfWeek(date, { weekStartsOn: 1 })
    const weekEnd = endOfWeek(date, { weekStartsOn: 1 })
    const week = Array.from({length: 7}, (_, i) => addDays(weekStart, i))
    return {
        week,
        weekStart,
        weekEnd,
    }
}