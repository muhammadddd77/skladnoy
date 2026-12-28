import { useRef } from "react";
import type { MouseEvent } from "react";
import LiquidGlass from "liquid-glass-react";
import { Outlet, useLocation } from "react-router";
import back from "../../3d/auth-back.webp";
import front from "../../3d/auth-front.webp";
import phone from "../../3d/auth-phone.webp";

export default function AuthLayout() {
  const { pathname } = useLocation();
  const page = useRef<HTMLElement>(null);

  function moveMouse(event: MouseEvent<HTMLElement>) {
    const x = (event.clientX / window.innerWidth) * 2 - 1;
    const y = (event.clientY / window.innerHeight) * 2 - 1;

    event.currentTarget.style.setProperty("--x", String(x));
    event.currentTarget.style.setProperty("--y", String(y));
  }

  return (
    <main ref={page} onMouseMove={moveMouse} className={"auth auth-" + pathname.slice(1)}>
      <div className="scene">
        <picture>
          <source media="(max-width: 767px)" srcSet={phone} />
          <img src={back} alt="" className="scene-back" />
        </picture>
        <img src={front} alt="" className="scene-front" />
      </div>

      <div key={pathname} className="auth-panel">
        <LiquidGlass mouseContainer={page} style={{ position: "absolute", top: "50%", left: "50%" }} cornerRadius={28} padding="0" displacementScale={90} blurAmount={0.1} saturation={150} aberrationIntensity={3} elasticity={0}>
          <div className="auth-glass" />
        </LiquidGlass>
        <div className="auth-content">
          <Outlet />
        </div>
      </div>
    </main>
  );
}
