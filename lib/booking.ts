/** Booking rules: weekdays only, at least one week out. */
export const isWeekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6;

export function firstBookable(today: Date) {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7);
  while (isWeekend(d)) d.setDate(d.getDate() + 1);
  return d;
}

/** Local YYYY-MM-DD, the format the EmailJS template already receives. */
export const isoDay = (d: Date) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");

/** The weeks of a month, Sunday first, with null outside the month. */
export function monthGrid(year: number, month: number): (Date | null)[] {
  const blanks = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  return [
    ...Array<null>(blanks).fill(null),
    ...Array.from({ length: days }, (_, i) => new Date(year, month, i + 1)),
  ];
}

export const dropOffTimes = Array.from({ length: 36 }, (_, i) => {
  const hour = 8 + Math.floor(i / 4);
  const minutes = String((i % 4) * 15).padStart(2, "0");
  return `${hour > 12 ? hour - 12 : hour}:${minutes} ${hour >= 12 ? "PM" : "AM"}`;
});
