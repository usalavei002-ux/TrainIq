import { ReservedSlot } from "./lib/buildReservedSlots";

export type FreeSlot = {
    start: Date;
    end: Date;
};

export default function buildFreeSlots(
    reservedSlots: ReservedSlot[],
    workStart: Date,
    workEnd: Date
): FreeSlot[] {
    const result: FreeSlot[] = [];
    let cursor = new Date(workStart);

    for (const slot of reservedSlots) {
        // Бронь полностью вне рабочего времени
        if (slot.end <= workStart) continue;
        if (slot.start >= workEnd) break;

        // Ограничиваем бронь рабочим временем
        const start = new Date(
            Math.max(slot.start.getTime(), workStart.getTime())
        );
        const end = new Date(
            Math.min(slot.end.getTime(), workEnd.getTime())
        );

        // Есть свободное время перед текущей бронью
        if (start > cursor) {
            result.push({
                start: new Date(cursor),
                end: new Date(start),
            });
        }

        // Перемещаем границу поиска свободного времени
        if (end > cursor) {
            cursor = new Date(end);
        }

        // Рабочий день закончился
        if (cursor >= workEnd) break;
    }

    // Свободное время после последней брони
    if (cursor < workEnd) {
        result.push({
            start: new Date(cursor),
            end: new Date(workEnd),
        });
    }

    return result;
}