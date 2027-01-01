import Boxes from "../../shared/ui/Boxes";

export default function Opening() {
  return (
    <div className="opening" aria-hidden="true">
      <div className="hall-stage hall-pallet"><Boxes place="pallet" count={16} /></div>
      <p>Собираем ваш прайс</p>
    </div>
  );
}
