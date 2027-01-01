import { useState } from "react";
import type { ChangeEvent } from "react";
import { CameraIcon } from "@phosphor-icons/react";
import Image from "next/image";

type Props = {
  photo?: string;
  onChoose: (photo: File) => void;
};

export default function PhotoField({ photo, onChoose }: Props) {
  const [preview, setPreview] = useState(photo);
  const [errorText, setErrorText] = useState("");

  function выбрать(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;
    if (file.size > 8000000) return setErrorText("Фото больше 8 МБ, выберите поменьше");

    setErrorText("");
    setPreview(URL.createObjectURL(file));
    onChoose(file);
  }

  return (
    <label className="photo-field">
      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={выбрать} className="sr-only" />
      {preview && <Image src={preview} alt="Фото товара" width={96} height={96} unoptimized className="size-24 shrink-0 rounded-lg object-cover" />}
      {!preview && <span className="grid size-24 shrink-0 place-items-center rounded-lg bg-field text-gray"><CameraIcon className="size-8" /></span>}
      <span>
        <b className="font-semibold text-sand">{preview ? "Изменить фото" : "Добавить фото"}</b>
        <span className="block text-sm text-gray">Его увидит оптовик по ссылке. JPG, PNG или WebP до 8 МБ.</span>
        <span role="alert" className="block text-sm text-error">{errorText}</span>
      </span>
    </label>
  );
}
