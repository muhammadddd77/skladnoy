import type { ReactNode } from "react";
import { ExitButton } from "../../features/auth";
import { ThemeButton } from "../../features/theme";
import type { Theme } from "../../features/theme";
import type { User } from "../api/types";
import PosTabs from "./PosTabs";
import Refresh from "./Refresh";

type Props = {
  user: User | null;
  theme: Theme;
  children: ReactNode;
};

const photo = "bg-[linear-gradient(#070a0e66,#070a0ecc_176px),url(../3d/shop1.webp)] bg-cover bg-center";
const close = "[clip-path:inset(0_0_calc(100%-176px))] transition-[clip-path] duration-1100 ease-[cubic-bezier(0.7,0,0.2,1)] starting:[clip-path:inset(0)] motion-reduce:transition-none";

export default function PosLayout({ user, theme, children }: Props) {
  return (
    <main className="relative isolate mx-auto min-h-svh max-w-310 px-6 pb-28 max-md:px-3 lg:pb-6">
      <Refresh />
      <div className={"absolute inset-x-[calc(50%-50vw)] top-0 -z-1 h-svh " + photo + " " + close} aria-hidden="true" />

      <header className="mb-6 flex h-44 flex-col justify-between py-5 text-[#fff3e6]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="font-title text-[26px] leading-9 font-medium">Касса</h1>
            <p className="wrap-anywhere">{user?.shop?.name}, {user?.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <ThemeButton theme={theme} />
            <ExitButton className="button">Выйти</ExitButton>
          </div>
        </div>
        <PosTabs />
      </header>

      {children}
    </main>
  );
}
