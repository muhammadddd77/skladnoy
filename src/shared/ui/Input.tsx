import type { ComponentProps, ReactNode } from "react";

type InputProps = ComponentProps<"input"> & { label: string; icon?: ReactNode; error?: string };

export default function Input({ label, icon, error, ...props }: InputProps) {
  return (
    <div>
      <label>
        <span className="block h-6 text-sm text-gray">{label}</span>
        <span className="field">
          {icon}
          <input aria-invalid={Boolean(error)} {...props} />
        </span>
      </label>
      <p className="h-6 text-sm text-error">{error}</p>
    </div>
  );
}
