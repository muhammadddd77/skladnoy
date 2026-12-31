import { execSync, spawn } from "child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "fs";

if (!existsSync("cloudflared.exe")) {
  console.log("Нет файла cloudflared.exe в папке проекта");
  process.exit();
}

const isOpen = await fetch("http://localhost:5180/login").catch(() => null);

if (isOpen) {
  console.log("Сайт уже открыт, второй раз запускать не нужно");
  if (existsSync("site.txt")) console.log("Адрес: " + readFileSync("site.txt", "utf8"));
  process.exit();
}

execSync("npx next build", { stdio: "inherit" });

const site = spawn("node", ["node_modules/next/dist/bin/next", "start", "-p", "5180"], { stdio: "inherit" });
const tunnel = spawn("./cloudflared.exe", ["tunnel", "--url", "http://localhost:5180"]);

tunnel.stderr.on("data", (text) => {
  const address = String(text).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);

  if (!address) return;
  writeFileSync("site.txt", address[0]);
  console.log("Сайт открыт для всех телефонов: " + address[0]);
  console.log("Кассир входит здесь: " + address[0] + "/login");
  console.log("Не закрывайте это окно. Выключить: Ctrl + C");
});

function close() {
  rmSync("site.txt", { force: true });
  site.kill();
  tunnel.kill();
  process.exit();
}

tunnel.on("exit", close);
process.on("SIGINT", close);
process.on("SIGHUP", close);
