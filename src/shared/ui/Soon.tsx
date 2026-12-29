export default function Soon({ title }: { title: string }) {
  return (
    <>
      <h1 className="title mb-3">{title}</h1>
      <p className="text-gray">Этот экран ещё не готов</p>
    </>
  );
}
