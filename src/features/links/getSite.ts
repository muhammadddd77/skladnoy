import { existsSync, readFileSync } from "fs";
import { networkInterfaces } from "os";
import { headers } from "next/headers";

function взятьАдресВайфая() {
  const networks = Object.values(networkInterfaces()).flat();
  const wifi = networks.find((item) => item?.family === "IPv4" && !item.internal && !item.address.startsWith("169.254"));

  return wifi?.address || "localhost";
}

export async function взятьСайт() {
  if (existsSync("site.txt")) return readFileSync("site.txt", "utf8").trim();

  const list = await headers();
  const host = list.get("host") || "";

  if (list.get("x-forwarded-proto") === "https") return "https://" + host;

  return "http://" + host.replace("localhost", взятьАдресВайфая());
}
