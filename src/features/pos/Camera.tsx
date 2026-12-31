import { useEffect, useEffectEvent, useRef } from "react";
import { readQr } from "./readQr";

type Props = {
  onCode: (code: string) => void;
  onFail: () => void;
};

export default function Camera({ onCode, onFail }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const sendCode = useEffectEvent(onCode);
  const sendFail = useEffectEvent(onFail);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    let camera: MediaStream | null = null;
    let isClosed = false;
    let lastCode = "";
    let lastTime = 0;

    async function openCamera() {
      try {
        camera = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        if (isClosed) return stopCamera();
        if (video.current) video.current.srcObject = camera;
      } catch {
        if (!isClosed) sendFail();
      }
    }

    function stopCamera() {
      camera?.getTracks().forEach((track) => track.stop());
    }

    function lookForCode() {
      if (!video.current) return;

      const code = readQr(canvas, video.current, video.current.videoWidth, video.current.videoHeight);
      if (!code) return;

      const isNew = code !== lastCode || Date.now() - lastTime > 1500;

      lastCode = code;
      lastTime = Date.now();
      if (isNew) sendCode(code);
    }

    openCamera();
    const timer = setInterval(lookForCode, 200);

    return () => {
      isClosed = true;
      clearInterval(timer);
      stopCamera();
    };
  }, []);

  return (
    <div className="relative mb-4 aspect-square max-h-[50svh] w-full overflow-hidden rounded-2xl bg-black">
      <video ref={video} autoPlay muted playsInline className="size-full object-cover" />
      <div className="absolute inset-[18%] rounded-2xl border-3 border-[#fff3e6] shadow-[0_0_0_999px_#05080b66]" />
    </div>
  );
}
