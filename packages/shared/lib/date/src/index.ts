function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function range(from: Date, to: Date): string {
  return `${formatDate(from)},${formatDate(to)}`;
}

export function lastDays(days: number): string {
  const to = new Date();
  const from = new Date();
  from.setDate(from.getDate() - days);
  return range(from, to);
}

export function thisYear(): string {
  const year = new Date().getFullYear();
  return `${year}-01-01,${year}-12-31`;
}

export function nextMonths(months: number): string {
  const from = new Date();
  from.setDate(from.getDate() + 1);
  const to = new Date();
  to.setMonth(to.getMonth() + months);
  return range(from, to);
}
