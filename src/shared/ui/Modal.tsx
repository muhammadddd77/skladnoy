import { useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";

type Props = {
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export default function Modal({ title, onClose, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog ref={dialog} onCancel={onClose} aria-labelledby="modal-title" className="modal">
      <h2 id="modal-title" className="title modal-top">{title}</h2>
      <div className="modal-body">{children}</div>
    </dialog>
  );
}
