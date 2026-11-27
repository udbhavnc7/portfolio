export type ContributionDay = { date: string; count: number; level: number };

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "2026-10-22" -> "22 Oct 2026" */
export const formatDay = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

export const contributionText = (day: ContributionDay) =>
  `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDay(day.date)}`;
