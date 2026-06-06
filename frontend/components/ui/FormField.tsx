import type { PropsWithChildren, ReactNode } from 'react';

type FormFieldProps = PropsWithChildren<{
  htmlFor?: string;
  label: string;
  required?: boolean;
  helper?: ReactNode;
  error?: string | null;
}>;

export function FormField({
  children,
  htmlFor,
  label,
  required = false,
  helper,
  error
}: FormFieldProps) {
  return (
    <label className="type-body-sm flex w-full flex-col gap-2 text-text" htmlFor={htmlFor}>
      <span className="type-label text-slate-700">
        {label}
        {required ? <span className="ml-1 text-error">*</span> : null}
      </span>
      {children}
      {error ? <span className="type-body-sm text-error">{error}</span> : null}
      {!error && helper ? <span className="type-body-sm text-muted">{helper}</span> : null}
    </label>
  );
}
