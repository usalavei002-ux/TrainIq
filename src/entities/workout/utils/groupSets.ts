import { GroupedSets } from "./groupSets.types";
import { DbSets } from "../types";

export function groupSets(sets: DbSets[]) {
  return sets.reduce<GroupedSets>((acc, set) => {
    const key = `${set.weight}-${set.reps}`;

    if (!acc[key]) {
      acc[key] = {
        weight: set.weight,
        reps: set.reps,
        count: 0,
      };
    }

    acc[key].count += 1;

    return acc;
  }, {});
}