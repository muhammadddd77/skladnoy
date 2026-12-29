export function showMoney(money: number) {
  const text = money.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return text.replace(/\s/g, "\u202f") + "\u00a0$";
}

export function showShort(money: number) {
  const text = money.toLocaleString("ru-RU", { notation: "compact", maximumSignificantDigits: 3 });
  return text.replace(/\s/g, " ");
}

export function showQty(quantity: number) {
  return quantity.toLocaleString("ru-RU").replace(/\s/g, "\u202f") + "\u00a0шт";
}

export function showDate(date: string) {
  return new Date(date).toLocaleDateString("ru-RU", { timeZone: "Asia/Dushanbe" });
}

export function showDay(date: string) {
  return new Date(date).toLocaleDateString("ru-RU", { day: "numeric", month: "long", timeZone: "UTC" });
}

export function showMonth(month: string) {
  const name = new Date(month).toLocaleDateString("ru-RU", { month: "long", timeZone: "UTC" });
  return name[0].toUpperCase() + name.slice(1) + " " + month.slice(0, 4);
}

export function showDayNumber(date: string) {
  return String(Number(date.slice(8)));
}

export function showDateTime(date: string) {
  return new Date(date).toLocaleString("ru-RU", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Dushanbe" });
}

export function getToday() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Dushanbe" });
}

export function getCurrentMonth() {
  return getToday().slice(0, 7);
}
