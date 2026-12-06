import { PeriodState } from "./getRange.types";
import { format } from "date-fns";
import { getRange } from "./getRange";

export function getPeriodRange(period?: PeriodState) {
  if (!period || period === "all") {
    return {
      from: null,
      to: null,
    };
  }

  const { from, to } = getRange(period, new Date());

  return {
    from: format(from, "yyyy-MM-dd"),
    to: format(to, "yyyy-MM-dd"),
  };
}