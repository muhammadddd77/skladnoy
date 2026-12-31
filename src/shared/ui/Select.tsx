import type { ComponentProps, ReactNode } from "react";
import Field from "./Field";

type SelectProps = ComponentProps<"select"> & { label: string; icon?: ReactNode; error?: string };

export default function Select({ label, icon, error, ...props }: SelectProps) {
  return (
    <Field label={label} icon={icon} error={error}>
      <select className="select" aria-invalid={Boolean(error)} {...props} />
    </Field>
  );
}
