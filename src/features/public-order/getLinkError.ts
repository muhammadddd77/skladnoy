export function взятьОшибкуСсылки(error = "", code = "") {
  if (code === "LINK_EXPIRED") return "Срок ссылки закончился. Попросите у продавца новую.";
  if (code === "LINK_DISABLED") return "Ссылку отключили. Попросите у продавца новую.";
  if (code === "NOT_FOUND") return "Ссылка не найдена. Проверьте, что адрес скопирован целиком.";
  return error;
}
