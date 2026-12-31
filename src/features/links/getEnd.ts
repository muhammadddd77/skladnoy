export function getEnd(days: string) {
  if (!days) return undefined;

  const date = new Date();
  date.setDate(date.getDate() + Number(days));
  return date.toISOString();
}
