import type { ReactNode } from "react";

type Props = {
  color: "green" | "red" | "sand" | "gray";
  children: ReactNode;
};

export default function Badge({ color, children }: Props) {
  return <span className={"badge badge-" + color}>{children}</span>;
}
