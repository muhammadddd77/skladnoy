"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/pos", text: "Продажа" },
  { href: "/pos/sales", text: "Мои продажи" },
  { href: "/pos/returns", text: "Возвраты" },
];

export default function PosTabs() {
  const pathname = usePathname();

  return (
    <nav className="tabs w-fit text-text">
      {tabs.map((tab) => <Link key={tab.href} href={tab.href} aria-current={pathname === tab.href ? "page" : undefined} className="tab">{tab.text}</Link>)}
    </nav>
  );
}
