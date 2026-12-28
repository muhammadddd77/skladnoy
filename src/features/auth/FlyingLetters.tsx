import type { CSSProperties } from "react";

export default function FlyingLetters({ text }: { text: string }) {
  return (
    <span className="letters" aria-hidden="true">
      {text.split("").map((letter, index) => {
        const side = ((index * 137) % 700) - 180;
        const up = -60 - ((index * 71) % 150);
        const turn = ((index * 197) % 900) - 450;
        const wait = index * 25;
        const style = { "--side": side + "px", "--up": up + "px", "--turn": turn + "deg", "--wait": wait + "ms" };

        return <span key={index} style={style as CSSProperties}>{letter}</span>;
      })}
    </span>
  );
}
