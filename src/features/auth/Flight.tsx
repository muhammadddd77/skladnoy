import { useRef } from "react";
import type { AnimationEvent } from "react";
import type { User } from "../../shared/api/types";

const film = new URL("../../3d/polet.mp4", import.meta.url).href;

type Props = {
  user: User | null;
  onEnd: () => void;
};

export default function Flight({ user, onEnd }: Props) {
  const video = useRef<HTMLVideoElement>(null);

  function показатьРолик(event: AnimationEvent) {
    if (event.animationName === "flight-start") video.current?.play();
  }

  function закрытьРолик(event: AnimationEvent) {
    if (event.animationName === "flight-end") onEnd();
  }

  return (
    <div onClick={onEnd} onAnimationStart={показатьРолик} onAnimationEnd={закрытьРолик} className={user ? "flight flight-" + user.role : "flight"}>
      <video ref={video} src={film} preload="auto" muted playsInline />
      <div className="flight-light" />

      {user?.role === "CASHIER" && (
        <div className="flight-shop">
          <h2>{user.shop?.name}</h2>
          <p>Хорошей смены, {user.name}</p>
        </div>
      )}
    </div>
  );
}
