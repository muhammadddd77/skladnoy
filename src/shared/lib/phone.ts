export function getPhoneNumbers(phone: string) {
  const numbers = phone.replace(/\D/g, "");

  if (numbers.length === 9) return "992" + numbers;
  return numbers;
}

export function isPhone(phone: string) {
  const numbers = getPhoneNumbers(phone);

  return numbers.length === 12 && numbers.startsWith("992");
}

export function showPhone(phone: string) {
  if (phone.length !== 13) return phone;

  return [phone.slice(0, 4), phone.slice(4, 6), phone.slice(6, 9), phone.slice(9, 11), phone.slice(11)].join(" ");
}
