import jsQR from "jsqr";

export function прочитатьQr(canvas: HTMLCanvasElement, picture: CanvasImageSource, width: number, height: number) {
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const scale = Math.min(1, 800 / Math.max(width, height));

  if (!context || !width) return "";

  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.drawImage(picture, 0, 0, canvas.width, canvas.height);

  const image = context.getImageData(0, 0, canvas.width, canvas.height);
  return jsQR(image.data, image.width, image.height)?.data || "";
}
