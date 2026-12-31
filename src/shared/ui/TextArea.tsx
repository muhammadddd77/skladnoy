import type { ComponentProps } from "react";
import Field from "./Field";

type TextAreaProps = ComponentProps<"textarea"> & { label: string; error?: string };

export default function TextArea({ label, error, ...props }: TextAreaProps) {
  return (
    <Field label={label} error={error}>
      <textarea aria-invalid={Boolean(error)} {...props} />
    </Field>
  );
}
