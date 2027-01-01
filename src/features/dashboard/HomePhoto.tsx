"use client";

import type { MouseEvent, ReactNode } from "react";

export default function HomePhoto({ children }: { children: ReactNode }) {
  function двигатьМышь(event: MouseEvent<HTMLElement>) {
    const x = event.clientX / window.innerWidth - 0.5;
    event.currentTarget.style.setProperty("--x", String(x));
  }

  return (
    <section onMouseMove={двигатьМышь} className="home">
      <div className="home-photo" />
      {children}
    </section>
  );
}
