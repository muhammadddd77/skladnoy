export function getSaleError(error = "", code = "") {
  if (code === "INSUFFICIENT_STOCK") return "Товара уже меньше. Исправьте количество и продайте ещё раз.";
  if (code) return error;
  return error + ". Продажа могла сохраниться: сначала посмотрите «Мои продажи».";
}
