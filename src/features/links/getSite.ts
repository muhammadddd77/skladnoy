import { existsSync, readFileSync } from "fs";
import { networkInterfaces } from "os";
import { headers } from "next/headers";

export async function getSite() {
  if (existsSync("site.txt")) return readFileSync("site.txt", "utf8").trim();

  const list = await headers();
  const host = list.get("host") || "";

  if (list.get("x-forwarded-proto") === "https") return "https://" + host;

  const networks = Object.values(networkInterfaces()).flat();
  const wifi = networks.find((item) => item?.family === "IPv4" && !item.internal && !item.address.startsWith("169.254"));

  if (!wifi) return "http://" + host;
  return "http://" + host.replace("localhost", wifi.address);
}
