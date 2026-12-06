import {
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  subWeeks,
} from "date-fns";

export function getRange(period: string | undefined, now: Date) {
  const thisWeek = {
    from: startOfWeek(now, {
      weekStartsOn: 1,
    }),
    to: endOfWeek(now, {
      weekStartsOn: 1,
    }),
  };

  switch (period) {
    case "thisWeek":
      return thisWeek;

    case "previousWeek": {
      const previousWeek = subWeeks(now, 1);

      return {
        from: startOfWeek(previousWeek, {
          weekStartsOn: 1,
        }),
        to: endOfWeek(previousWeek, {
          weekStartsOn: 1,
        }),
      };
    }

    case "previousTwoWeeks": {
      const twoWeeksAgo = subWeeks(now, 2);
      const previousWeek = subWeeks(now, 1);

      return {
        from: startOfWeek(twoWeeksAgo, {
          weekStartsOn: 1,
        }),
        to: endOfWeek(previousWeek, {
          weekStartsOn: 1,
        }),
      };
    }

    case "thisMonth":
      return {
        from: startOfMonth(now),
        to: endOfMonth(now),
      };

    default:
      return thisWeek;
  }
}