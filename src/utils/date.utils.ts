export function formatDate(date: Date, locale = 'en-US'): string {
  if (Number.isNaN(date.getTime())) {
    throw new RangeError('Cannot format an invalid date');
  }
  return new Intl.DateTimeFormat(locale).format(date);
}

export function addDays(date: Date, days: number): Date {
  if (Number.isNaN(date.getTime())) {
    throw new RangeError('Cannot add days to an invalid date');
  }
  if (!Number.isFinite(days)) {
    throw new RangeError('Days must be a finite number');
  }
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function toDateInputValue(date: Date): string {
  if (Number.isNaN(date.getTime())) {
    throw new RangeError('Cannot convert an invalid date');
  }
  return date.toISOString().slice(0, 10);
}
