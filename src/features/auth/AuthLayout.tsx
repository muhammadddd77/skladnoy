"use client";

import { useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import { WarehouseIcon } from "@phosphor-icons/react";
import LiquidGlass from "liquid-glass-react";
import { usePathname } from "next/navigation";
import back from "../../3d/auth-back.webp";
import front from "../../3d/auth-front.webp";
import phone from "../../3d/auth-phone.webp";
import { ThemeButton } from "../theme";
import type { Theme } from "../theme";

export default function AuthLayout({ theme, children }: { theme: Theme; children: ReactNode }) {
  const pathname = usePathname();
  const page = useRef<HTMLElement>(null);

  function двигатьМышь(event: MouseEvent<HTMLElement>) {
    const x = (event.clientX / window.innerWidth) * 2 - 1;
    const y = (event.clientY / window.innerHeight) * 2 - 1;

    event.currentTarget.style.setProperty("--x", String(x));
    event.currentTarget.style.setProperty("--y", String(y));
  }

  return (
    <main ref={page} onMouseMove={двигатьМышь} className={"auth auth-" + pathname.slice(1)}>
      <div className="scene">
        <picture>
          <source media="(max-width: 767px)" srcSet={phone.src} />
          <img src={back.src} alt="" className="scene-back" />
        </picture>
        <img src={front.src} alt="" className="scene-front" />
      </div>

      <div className="auth-theme"><ThemeButton theme={theme} /></div>

      <div key={pathname} className="auth-panel">
        <LiquidGlass mouseContainer={page} style={{ position: "absolute", top: "50%", left: "50%" }} cornerRadius={28} padding="0" displacementScale={40} blurAmount={0.5} saturation={120} aberrationIntensity={0} elasticity={0}>
          <div className="auth-glass" />
        </LiquidGlass>
        <div className="auth-content">
          <div className="auth-logo"><WarehouseIcon />Склад и продажи</div>
          {children}
        </div>
      </div>
    </main>
  )
}
