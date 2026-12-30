import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { getTheme, getUser } from "./cookies";
import Providers from "./Providers";
import "./index.css";
import "../features/auth/auth.css";
import "../features/theme/theme.css";

export const metadata: Metadata = { title: "Склад и продажи", icons: "/favicon.svg" };
export const viewport: Viewport = { themeColor: "#0b1015" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const user = await getUser();
  const theme = await getTheme();

  return (
    <html lang="ru" data-theme={theme}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Onest:wght@400..600&family=Unbounded:wght@500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Providers user={user}>{children}</Providers>
      </body>
    </html>
  );
}
