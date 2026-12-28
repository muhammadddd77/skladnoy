import { logout } from "../../shared/api/client";
import Button from "../../shared/ui/Button";

export default function Pos() {
  return (
    <main className="page">
      <div className="page-top">
        <h1 className="title">Касса</h1>
        <Button onClick={logout}>Выйти</Button>
      </div>
    </main>
  );
}
