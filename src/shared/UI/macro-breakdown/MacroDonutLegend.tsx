import { MacroSegment } from "@/src/entities/meal/constatnts/macros.types";

export default function MacroDonutLegend ({segments}: {segments: MacroSegment[]}) {
    return (
        <div className="flex flex-col gap-2 justify-center">
            {segments.map(s => (
                <div
                    key={s.key}
                    className="flex items-center gap-3"
                >
                    <div
                        className="w-4 h-4 rounded-full"
                        style={{
                            backgroundColor: s.colorHex
                        }}
                    />

                    <span>{s.label} : {Math.round(s.value)} g ({Math.round(s.percent * 100)} %)</span>
                </div>
            ))}
        </div>
    )
}