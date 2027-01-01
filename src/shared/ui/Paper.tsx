import type { ReactNode } from "react";

type Props = {
  className: string;
  children: ReactNode;
};

export default function Paper({ className, children }: Props) {
  return <article className={"paper " + className}>{children}</article>;
}
