import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { взятьТему } from "../features/theme/getTheme";
import Toast from "../shared/ui/Toast";
import "./index.css";
import "../shared/ui/ui.css";
import "../shared/ui/list.css";
import "../shared/ui/hall.css";
import "../shared/ui/paper.css";
import "../shared/layout/menu.css";
import "../shared/layout/pos.css";
import "../features/auth/auth.css";
import "../features/dashboard/dashboard.css";
import "../features/products/products.css";
import "../features/admin/admin.css";
import "../features/receipts/receipts.css";
import "../features/shops/shops.css";
import "../features/transfer/transfer.css";
import "../features/batches/batches.css";
import "../features/links/links.css";
import "../features/pos/pos.css";
import "../features/public-order/public-order.css";
import "../features/returns/returns.css";
import "../features/shipments/shipments.css";
import "../features/theme/theme.css";

export const metadata: Metadata = { title: "Склад и продажи", icons: "/favicon.svg" };
export const viewport: Viewport = { themeColor: "#0b1015" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const theme = await взятьТему();

  return (
    <html lang="ru" data-theme={theme}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Onest:wght@400..600&family=Unbounded:wght@500&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
        <Toast />
      </body>
    </html>
  );
}
