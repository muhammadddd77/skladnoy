"use client";

import { useRouter } from "next/navigation";

type Props = {
  text?: string;
  code?: string;
  onRetry?: () => void;
};

export default function ErrorBox({ text, code, onRetry }: Props) {
  const router = useRouter();

  return (
    <div role="alert" className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-error">{text}</p>
      {code !== "NOT_FOUND" && <button onClick={onRetry || router.refresh} className="button-dark">Повторить</button>}
    </div>
  );
}
