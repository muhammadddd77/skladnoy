import type { ComponentProps } from "react";

type TextAreaProps = ComponentProps<"textarea"> & { label: string; error?: string };

export default function TextArea({ label, error, ...props }: TextAreaProps) {
  return (
    <div>
      <label>
        <span className="block h-6 text-sm text-gray">{label}</span>
        <span className="field"><textarea aria-invalid={Boolean(error)} {...props} /></span>
      </label>
      <p className="h-6 text-sm text-error">{error}</p>
    </div>
  );
}
