export function getErrorText(error: Error) {
  if (error.name === "ServerError") return error.message;
  return "Нет связи с сервером";
}
