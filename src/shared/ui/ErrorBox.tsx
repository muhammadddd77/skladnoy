import { getErrorText } from "../lib/errors";

export default function ErrorBox({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-error">{getErrorText(error)}</p>
      <button onClick={onRetry} className="button-dark">Повторить</button>
    </div>
  );
}
