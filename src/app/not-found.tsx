import Link from "next/link";
import "./not-found.css";

export default function NotFound() {
  return (
    <main className="page lost">
      <div role="img" aria-label="404" className="lost-code">
        <span>4</span>
        <div className="lost-cart" />
        <span>4</span>
      </div>

      <h1 className="title">Страница не найдена</h1>
      <p>Проверьте адрес или вернитесь на главную</p>
      <Link href="/login" className="button">На главную</Link>
    </main>
  );
}
