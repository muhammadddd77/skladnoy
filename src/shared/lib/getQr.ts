import { encode } from "uqr";

export function взятьQr(text: string) {
  const { data, size } = encode(text, { ecc: "M", border: 4 });
  let path = "";

  data.forEach((row, y) => {
    row.forEach((isBlack, x) => {
      if (isBlack) path += "M" + x + " " + y + "h1v1h-1z";
    });
  });

  return { path, size };
}
