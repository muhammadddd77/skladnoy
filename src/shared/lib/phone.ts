export function getPhone(phone: string) {
  const numbers = phone.replace(/\D/g, "");

  if (numbers.length === 9) return "992" + numbers;
  return numbers;
}

export function isPhone(phone: string) {
  const numbers = getPhone(phone);
  return numbers.length === 12 && numbers.startsWith("992");
}
