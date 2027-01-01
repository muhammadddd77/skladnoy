import { useEffect, useEffectEvent, useRef } from "react";
import { прочитатьQr } from "./readQr";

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

    async function открытьКамеру() {
      try {
        camera = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        if (isClosed) return остановитьКамеру();
        if (video.current) video.current.srcObject = camera;
      } catch {
        if (!isClosed) sendFail();
      }
    }

    function остановитьКамеру() {
      camera?.getTracks().forEach((track) => track.stop());
    }

    function искатьКод() {
      if (!video.current) return;

      const code = прочитатьQr(canvas, video.current, video.current.videoWidth, video.current.videoHeight);
      if (!code) return;

      const isNew = code !== lastCode || Date.now() - lastTime > 1500;

      lastCode = code;
      lastTime = Date.now();
      if (isNew) sendCode(code);
    }

    открытьКамеру();
    const timer = setInterval(искатьКод, 200);

    return () => {
      isClosed = true;
      clearInterval(timer);
      остановитьКамеру();
    };
  }, []);

  return (
    <div className="camera">
      <video ref={video} autoPlay muted playsInline className="size-full object-cover" />
      <div className="camera-frame" />
    </div>
  );
}
