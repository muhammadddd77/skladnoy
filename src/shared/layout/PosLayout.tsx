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

export default function PosLayout({ user, theme, children }: Props) {
  return (
    <main className="pos">
      <Refresh />
      <div className="pos-photo" aria-hidden="true" />

      <header className="pos-top">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1>Касса</h1>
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
