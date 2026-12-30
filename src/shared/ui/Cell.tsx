import type { ComponentProps } from "react";

export default function Cell({ error, ...props }: ComponentProps<"input"> & { error?: string }) {
  return (
    <>
      <input className="cell" autoComplete="off" aria-invalid={Boolean(error)} {...props} />
      {error && <p className="cell-error">{error}</p>}
    </>
  );
}
