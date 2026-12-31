import type { ReactNode } from "react";

type Props = {
  className: string;
  children: ReactNode;
};

const colors = "[--color-text:#1b232a] [--color-sand:#743d08] [--color-error:#96231a] [--color-gray:#55616b] [--line:#1b232a29] [--input:#ffffff80] [--line-strong:#1b232a52]";
const enter = "origin-top transition duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-safe:starting:opacity-0 motion-safe:starting:[transform:perspective(1400px)_translateY(90px)_rotateX(-38deg)]";

export default function Paper({ className, children }: Props) {
  return <article className={"rounded-sm bg-(--paper) text-text shadow-[0_1px_2px_#0000004d,0_30px_70px_#00000073] " + colors + " " + enter + " " + className}>{children}</article>;
}
