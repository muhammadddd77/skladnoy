"use client";

import { useRef } from "react";
import type { AnimationEvent } from "react";
import { XIcon } from "@phosphor-icons/react";
import { useToastStore } from "../lib/toastStore";
import "./toast.css";

const film = new URL("../../3d/rolik.mp4", import.meta.url).href;

export default function Toast() {
  const video = useRef<HTMLVideoElement>(null);
  const toast = useToastStore((state) => state.toast);
  const hideToast = useToastStore((state) => state.hideToast);

  function показатьРолик(event: AnimationEvent) {
    if (event.animationName === "toast-come") video.current?.play();
  }

  function закрытьВКонце(event: AnimationEvent) {
    if (event.animationName === "toast-leave") hideToast();
  }

  return (
    <div role="status" className="toast-place">
      {toast && (
        <div key={toast.id}>
          <div className="toast-cart" aria-hidden="true" />

          <div onAnimationStart={показатьРолик} onAnimationEnd={закрытьВКонце} className="toast">
            <div className="toast-film" aria-hidden="true"><video ref={video} src={film} preload="auto" muted playsInline /></div>

            <svg viewBox="0 0 40 40" className="toast-stamp" aria-hidden="true">
              <circle cx="20" cy="20" r="17" />
              <path d="m12 20.5 5.5 5.5L28.5 14.5" />
            </svg>

            <div className="toast-text">
              <b>{toast.title}</b>
              <p>{toast.text}</p>
              {toast.plus && <p className="toast-plus">{toast.plus}</p>}
            </div>

            <button onClick={hideToast} aria-label="Закрыть сообщение" className="toast-close"><XIcon /></button>
          </div>
        </div>
      )}
    </div>
  );
}
