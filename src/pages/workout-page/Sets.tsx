import { DbSets } from "@/src/entities/workout/types";
import { groupSets } from "@/src/entities/workout/utils/groupSets";

export function Sets ({sets}: {sets: DbSets[]}) {
    const grouped = groupSets(sets)
    const totalReps = Object.values(grouped).reduce((acc, set) => acc + set.reps, 0);
    const totalSets = Object.values(grouped).reduce((acc, set) => acc + set.count, 0);
    const totalValue = Object.values(grouped).reduce(
        (acc, set) => acc + set.weight * set.reps * set.count,
        0
      );

    return (
        <div className=" ">
            <div className="divide-y divide-gray-200">
                {Object.values(grouped).map((set, i) => (
                    <div key={i} className="grid grid-cols-4 ">
                            <span>{set.weight}</span>
                            <span>{set.reps}</span>
                            <span>{set.count}</span>
                            <span>{set.weight * set.reps * set.count}</span>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-4">
                <span className="font-semibold">Total </span>
                <span className="font-semibold">{totalReps}</span>
                <span className="font-semibold">{totalSets}</span>
                <span className="font-semibold">{totalValue}</span>
            </div>
        </div>
    )
}