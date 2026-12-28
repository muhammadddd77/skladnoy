export function showMoney(money: number) {
  return money.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " $";
}

export function showQty(quantity: number) {
  return quantity.toLocaleString("ru-RU") + " шт";
}

export function showDate(date: string) {
  return new Date(date).toLocaleDateString("ru-RU", { timeZone: "Asia/Dushanbe" });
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
