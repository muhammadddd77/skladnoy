export function getNumber(text: string) {
  return Number(text.replace(/\s/g, "").replace(",", "."));
}

export function getPlus(text: string) {
  const number = getNumber(text);
  return number > 0 ? number : 0;
}

export function writePrice(price: number) {
  return price.toFixed(2).replace(".", ",");
}
