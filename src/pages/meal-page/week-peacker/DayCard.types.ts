export type DayCardProps = {
    date: Date,
    selectedDate: Date,
    onSelect: (date: Date) => void,
}