import type { ReactNode } from "react";

type Props = {
  label: string;
  icon?: ReactNode;
  error?: string;
  children: ReactNode;
};

export default function Field({ label, icon, error, children }: Props) {
  return (
    <div>
      <label>
        <span className="block h-6 text-sm text-gray">{label}</span>
        <span className="field">{icon}{children}</span>
      </label>
      <p className="h-6 text-sm text-error">{error}</p>
    </div>
  );
}
