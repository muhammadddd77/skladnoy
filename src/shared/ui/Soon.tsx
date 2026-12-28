import { Link } from "react-router";

export default function Soon({ title }: { title: string }) {
  return (
    <>
      <div className="page-top">
        <h1 className="title">{title}</h1>
      </div>
      <section className="panel">
        <p className="mb-6">Этот экран ещё не готов, он будет на следующих этапах.</p>
        <Link to="/" className="button w-fit">На главную</Link>
      </section>
    </>
  );
}
