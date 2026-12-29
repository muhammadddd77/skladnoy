"use client";

import Button from "../../shared/ui/Button";
import { exit } from "../auth";
import { ThemeButton } from "../theme";
import type { Theme } from "../theme";

export default function Pos({ theme }: { theme: Theme }) {
  return (
    <main className="page">
      <div className="page-top">
        <h1 className="title">Касса</h1>
        <div className="flex items-center gap-3">
          <ThemeButton theme={theme} />
          <Button onClick={exit}>Выйти</Button>
        </div>
      </div>
    </main>
  );
}
