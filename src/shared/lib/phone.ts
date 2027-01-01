export function взятьЦифрыТелефона(phone: string) {
  const numbers = phone.replace(/\D/g, "");

  if (numbers.length === 9) return "992" + numbers;
  return numbers;
}

export function этоТелефон(phone: string) {
  const numbers = взятьЦифрыТелефона(phone);

  return numbers.length === 12 && numbers.startsWith("992");
}

export function показатьТелефон(phone: string) {
  if (phone.length !== 13) return phone;

  return phone.slice(0, 4) + " " + phone.slice(4, 6) + " " + phone.slice(6, 9) + " " + phone.slice(9, 11) + " " + phone.slice(11);
}
