function makeNarrow(text: string) {
  return text.replace(/\s/g, "\u202f");
}

export function showMoney(money: number) {
  const text = money.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return makeNarrow(text) + "\u00a0$";
}

export function showDollars(money: number) {
  return makeNarrow(Math.round(money).toLocaleString("ru-RU")) + "\u00a0$";
}

export function showQty(quantity: number) {
  return makeNarrow(quantity.toLocaleString("ru-RU")) + "\u00a0шт";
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

export function showTime(date: string) {
  return new Date(date).toLocaleTimeString("ru-RU", { timeStyle: "short", timeZone: "Asia/Dushanbe" });
}

export function getToday() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Dushanbe" });
}

export function getCurrentMonth() {
  return getToday().slice(0, 7);
}

export function showPercent(share: number) {
  const text = (share * 100).toLocaleString("ru-RU", { maximumFractionDigits: 1 });
  return makeNarrow(text) + "\u00a0%";
}

export function getMonthBefore(month: string) {
  const date = new Date(month);
  date.setUTCMonth(date.getUTCMonth() - 1);
  return date.toISOString().slice(0, 7);
}
