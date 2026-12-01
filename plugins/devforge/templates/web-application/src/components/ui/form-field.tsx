import type { ComponentProps } from "react";

const inputClass = "mt-2 block w-full rounded-control border border-field bg-surface px-4 py-3 text-base text-ink";

type FormFieldProps = Omit<ComponentProps<"input">, "id" | "name"> & {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  multiline?: boolean;
  rows?: number;
};

// A visible label, an optional hint, and an error tied to the control for screen readers.
export function FormField({ name, label, error, hint, multiline = false, rows = 4, className = "", ...props }: FormFieldProps) {
  const describedBy = [hint ? `${name}-hint` : null, error ? `${name}-error` : null].filter(Boolean).join(" ") || undefined;
  const shared = { id: name, name, "aria-invalid": Boolean(error), "aria-describedby": describedBy };
  return (
    <div>
      <label htmlFor={name} className="font-semibold">{label}</label>
      {hint && <p id={`${name}-hint`} className="mt-1 text-ink-muted">{hint}</p>}
      {multiline ? (
        <textarea {...shared} rows={rows} defaultValue={props.defaultValue as string | undefined} required={props.required} className={`${inputClass} ${className}`} />
      ) : (
        <input {...shared} {...props} className={`${inputClass} ${className}`} />
      )}
      {error && <p id={`${name}-error`} className="mt-2 text-error">{error}</p>}
    </div>
  );
}
