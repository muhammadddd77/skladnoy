import { useState } from "react";
import type { ChangeEvent } from "react";
import { CameraIcon } from "@phosphor-icons/react";
import Button from "../../shared/ui/Button";
import Modal from "../../shared/ui/Modal";
import Camera from "./Camera";
import { readQr } from "./readQr";

type Result = { isAdded: boolean; text: string };

type Props = {
  onScan: (code: string) => Result;
  onClose: () => void;
};

export default function Scanner({ onScan, onClose }: Props) {
  const [hasCamera, setHasCamera] = useState(true);
  const [result, setResult] = useState<Result | null>(null);

  function showCode(code: string) {
    setResult(onScan(code));
    navigator.vibrate?.(80);
  }

  async function readPhoto(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target;
    const file = input.files?.[0];

    if (!file) return;

    try {
      const photo = await createImageBitmap(file);
      const code = readQr(document.createElement("canvas"), photo, photo.width, photo.height);

      setResult(code ? onScan(code) : { isAdded: false, text: "QR не видно. Снимите ближе и ровнее." });
    } catch {
      setResult({ isAdded: false, text: "Фото не открылось. Снимите ещё раз." });
    }

    input.value = "";
  }

  return (
    <Modal title="Сканировать QR" onClose={onClose}>
      {hasCamera && <Camera onCode={showCode} onFail={() => setHasCamera(false)} />}

      {hasCamera && !result && <p>Наведите камеру на QR товара. Он сам попадёт в чек.</p>}
      {!hasCamera && !result && <p>Живая камера не открылась. Нажмите «Снять QR» и сфотографируйте код.</p>}
      <p role="status" className={"text-lg font-semibold " + (result?.isAdded ? "text-plus" : "text-error")}>{result?.text}</p>
      {hasCamera && result && <p className="text-sm text-gray">Ещё один такой же: уберите камеру на секунду и наведите снова.</p>}

      <div className="modal-buttons">
        {!hasCamera && (
          <label className="button relative !h-12 focus-within:outline-2 focus-within:outline-sand">
            <CameraIcon />Снять QR
            <input type="file" accept="image/*" capture="environment" onChange={readPhoto} className="absolute inset-0 cursor-pointer opacity-0" />
          </label>
        )}
        <Button onClick={onClose} className="!h-12">Готово</Button>
      </div>
    </Modal>
  );
}
