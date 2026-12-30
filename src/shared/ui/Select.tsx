import type { ComponentProps, ReactNode } from "react";

type SelectProps = ComponentProps<"select"> & { label: string; icon?: ReactNode; error?: string };

export default function Select({ label, icon, error, ...props }: SelectProps) {
  return (
    <div>
      <label>
        <span className="block h-6 text-sm text-gray">{label}</span>
        <span className="field">
          {icon}
          <select className="select" aria-invalid={Boolean(error)} {...props} />
        </span>
      </label>
      <p className="h-6 text-sm text-error">{error}</p>
    </div>
  );
}
