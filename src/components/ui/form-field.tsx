import { cloneElement, useId, type ReactElement } from "react";

type ControlProps = {
  id?: string;
  className?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
};

type FormFieldProps = {
  label: string;
  error?: string;
  children: ReactElement<ControlProps>;
};

/** Connects a label and an error message to the input or textarea inside it. */
export function FormField({ label, error, children }: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="grid content-start gap-1.5">
      <label htmlFor={id} className="text-[0.9375rem] font-semibold">
        {label}
      </label>
      {cloneElement(children, {
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
        className:
          "min-h-12.5 w-full rounded-lg border-[1.5px] border-input bg-background px-3.5 py-3 text-base/snug aria-invalid:border-2 aria-invalid:border-foreground",
      })}
      {error && (
        <p id={errorId} className="text-[0.9375rem] font-semibold text-accent">
          {error}
        </p>
      )}
    </div>
  );
}
