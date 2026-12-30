import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  href: string;
  children: ReactNode;
};

export default function MenuLink({ href, children }: Props) {
  const pathname = usePathname();
  let isActive = pathname.startsWith(href);

  if (href === "/") isActive = pathname === "/";

  return <Link href={href} aria-current={isActive ? "page" : undefined}>{children}</Link>;
}
