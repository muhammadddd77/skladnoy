import { showDate, showMoney } from "../../shared/lib/format";

function getDebtText(debt: number) {
  if (debt > 0) return "Осталось заплатить: " + showMoney(debt) + ".";
  return "Долга больше нет, спасибо!";
}

export function getDebtMessage(name: string, debt: number) {
  return "Здравствуйте, " + name + "! Ваш долг за товар: " + showMoney(debt) + ". Напишите, пожалуйста, когда сможете оплатить.";
}

export function getPaymentMessage(name: string, sum: number, debt: number) {
  return "Здравствуйте, " + name + "! Мы получили вашу оплату: " + showMoney(sum) + ". " + getDebtText(debt);
}

export function getPaymentText(name: string, date: string, sum: number, debt: number) {
  return "Здравствуйте, " + name + "!\n\n" + showDate(date) + " мы получили вашу оплату: " + showMoney(sum) + ".\n" + getDebtText(debt) + "\n\nКвитанция во вложении.";
}

export function getShipmentText(name: string, number: string, date: string, sum: number, debt: number) {
  return "Здравствуйте, " + name + "!\n\n" + showDate(date) + " вы получили товар в долг по накладной " + number + " на сумму " + showMoney(sum) + ".\nВаш долг после неё: " + showMoney(debt) + ".\n\nНакладная во вложении.";
}
