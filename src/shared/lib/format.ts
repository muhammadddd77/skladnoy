function сделатьУзкийПробел(text: string) {
  return text.replace(/\s/g, "\u202f");
}

export function показатьДеньги(money: number) {
  const text = money.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return сделатьУзкийПробел(text) + "\u00a0$";
}

export function показатьДоллары(money: number) {
  return сделатьУзкийПробел(Math.round(money).toLocaleString("ru-RU")) + "\u00a0$";
}

export function показатьКоличество(quantity: number) {
  return сделатьУзкийПробел(quantity.toLocaleString("ru-RU")) + "\u00a0шт";
}

export function показатьДату(date: string) {
  return new Date(date).toLocaleDateString("ru-RU", { timeZone: "Asia/Dushanbe" });
}

export function показатьДень(date: string) {
  return new Date(date).toLocaleDateString("ru-RU", { day: "numeric", month: "long", timeZone: "UTC" });
}

export function показатьМесяц(month: string) {
  const name = new Date(month).toLocaleDateString("ru-RU", { month: "long", timeZone: "UTC" });
  return name[0].toUpperCase() + name.slice(1) + " " + month.slice(0, 4);
}

export function показатьНомерДня(date: string) {
  return String(Number(date.slice(8)));
}

export function показатьДатуИВремя(date: string) {
  return new Date(date).toLocaleString("ru-RU", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Dushanbe" });
}

export function показатьВремя(date: string) {
  return new Date(date).toLocaleTimeString("ru-RU", { timeStyle: "short", timeZone: "Asia/Dushanbe" });
}

export function взятьСегодня() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Dushanbe" });
}

export function взятьЭтотМесяц() {
  return взятьСегодня().slice(0, 7);
}

export function показатьПроцент(share: number) {
  const text = (share * 100).toLocaleString("ru-RU", { maximumFractionDigits: 1 });
  return сделатьУзкийПробел(text) + "\u00a0%";
}

export function взятьПрошлыйМесяц(month: string) {
  const date = new Date(month);
  date.setUTCMonth(date.getUTCMonth() - 1);
  return date.toISOString().slice(0, 7);
}
