import { format, parseISO } from "date-fns";

export const formatDate = (iso: string): string =>
  format(parseISO(iso), "MMM d, yyyy");

export const formateEstimate = (hours?: number) => {
  if (hours === undefined || !Number.isFinite(hours) || hours <= 0) return "-";

  return `${hours} ${hours === 1 ? "hr" : "hrs"}`;
};

const parseDate = (value: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  return m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(value);
};

const DAY_MS = 86_400_000;
export const formateDue = (value: string) => {
  const date = parseDate(value);
  if (Number.isNaN(date.getTime())) return { label: value, hint: "" };

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.round((date.getTime() - today.getTime()) / DAY_MS);

  const label = date.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: date.getFullYear() === today.getFullYear() ? undefined : "numeric",
  });

  const hint =
    diff === 0
      ? "Today"
      : diff === 1
        ? "Tomorrow"
        : diff === -1
          ? "Yesterday"
          : diff > 0
            ? `In ${diff} days`
            : `${-diff} days ago`;

  return { label, hint };
};
