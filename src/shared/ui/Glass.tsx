"use client";

import type { ReactNode } from "react";
import LiquidGlass from "liquid-glass-react";

export default function Glass({ children }: { children: ReactNode }) {
  return (
    <div className="glass-box">
      <div className="glass-back" aria-hidden="true">
        <LiquidGlass style={{ position: "absolute", top: "50%", left: "50%" }} cornerRadius={20} padding="0" displacementScale={50} blurAmount={0.06} saturation={130} aberrationIntensity={1} elasticity={0}>
          <div className="glass-color" />
        </LiquidGlass>
      </div>
      <div className="glass-content">{children}</div>
    </div>
  );
}
