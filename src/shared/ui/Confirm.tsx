import Button from "./Button";
import Modal from "./Modal";

type Props = {
  title: string;
  text: string;
  button: string;
  onConfirm: () => void;
  onClose: () => void;
};

export default function Confirm({ title, text, button, onConfirm, onClose }: Props) {
  return (
    <Modal title={title} onClose={onClose}>
      <p>{text}</p>
      <div className="modal-buttons">
        <button type="button" onClick={onClose} className="button-dark">Не сейчас</button>
        <Button onClick={onConfirm}>{button}</Button>
      </div>
    </Modal>
  );
}
