import { показатьДату, показатьДеньги } from "../../shared/lib/format";

function взятьТекстДолга(debt: number) {
  if (debt > 0) return "Осталось заплатить: " + показатьДеньги(debt) + ".";
  return "Долга больше нет, спасибо!";
}

export function взятьСообщениеОДолге(name: string, debt: number) {
  return "Здравствуйте, " + name + "! Ваш долг за товар: " + показатьДеньги(debt) + ". Напишите, пожалуйста, когда сможете оплатить.";
}

export function взятьСообщениеОбОплате(name: string, sum: number, debt: number) {
  return "Здравствуйте, " + name + "! Мы получили вашу оплату: " + показатьДеньги(sum) + ". " + взятьТекстДолга(debt);
}

export function взятьТекстОплаты(name: string, date: string, sum: number, debt: number) {
  return "Здравствуйте, " + name + "!\n\n" + показатьДату(date) + " мы получили вашу оплату: " + показатьДеньги(sum) + ".\n" + взятьТекстДолга(debt) + "\n\nКвитанция во вложении.";
}

export function взятьТекстНакладной(name: string, number: string, date: string, sum: number, debt: number) {
  return "Здравствуйте, " + name + "!\n\n" + показатьДату(date) + " вы получили товар в долг по накладной " + number + " на сумму " + показатьДеньги(sum) + ".\nВаш долг после неё: " + показатьДеньги(debt) + ".\n\nНакладная во вложении.";
}
