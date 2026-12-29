import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MenuLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  let isActive = pathname.startsWith(href);

  if (href === "/") isActive = pathname === "/";

  return <Link href={href} aria-current={isActive ? "page" : undefined}>{children}</Link>;
}
