export function взятьЧисло(text: string) {
  return Number(text.replace(/\s/g, "").replace(",", "."));
}

export function взятьПлюс(text: string) {
  const number = взятьЧисло(text);
  return number > 0 ? number : 0;
}

export function написатьЦену(price: number) {
  return price.toFixed(2).replace(".", ",");
}
