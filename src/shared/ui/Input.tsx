import type { ComponentProps, ReactNode } from "react";
import Field from "./Field";

type InputProps = ComponentProps<"input"> & { label: string; icon?: ReactNode; error?: string };

export default function Input({ label, icon, error, ...props }: InputProps) {
  return (
    <Field label={label} icon={icon} error={error}>
      <input aria-invalid={Boolean(error)} {...props} />
    </Field>
  );
}
