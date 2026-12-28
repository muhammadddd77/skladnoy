export default function Loading() {
  return (
    <div role="status" aria-label="Загрузка" className="flex flex-col gap-3">
      <div className="loading" />
      <div className="loading" />
      <div className="loading" />
    </div>
  );
}
