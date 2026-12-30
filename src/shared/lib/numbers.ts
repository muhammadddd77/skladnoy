export function getNumber(text: string) {
  return Number(text.replace(/\s/g, "").replace(",", "."));
}

export function getPlus(text: string) {
  const number = getNumber(text);
  return number > 0 ? number : 0;
}
