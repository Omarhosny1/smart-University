import type { ComponentProps, ReactNode } from "react";
import { LuChevronDown, LuSearch } from "react-icons/lu";
import { Switch as SwitchPrimitive } from "@/components/ui/switch";
import { cn } from "@/lib/cn";

export function Field({
  label,
  htmlFor,
  hint,
  error,
  required,
  children,
  className,
}: {
  label?: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label ? (
        <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
          {label}
          {required ? (
            <span className="ms-0.5 text-error" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}
      {children}
      {error ? (
        <p id={htmlFor ? `${htmlFor}-error` : undefined} className="text-xs font-medium text-error">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

const fieldBase =
  "w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground shadow-xs outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/25 disabled:cursor-not-allowed disabled:opacity-60";

export function Input({
  className,
  invalid,
  ...props
}: ComponentProps<"input"> & { invalid?: boolean }) {
  return (
    <input
      className={cn(
        fieldBase,
        "h-10",
        invalid && "border-error focus:border-error focus:ring-error/25",
        className,
      )}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
}

export function Textarea({
  className,
  invalid,
  ...props
}: ComponentProps<"textarea"> & { invalid?: boolean }) {
  return (
    <textarea
      className={cn(
        fieldBase,
        "min-h-24 resize-y py-2.5 leading-relaxed",
        invalid && "border-error focus:border-error focus:ring-error/25",
        className,
      )}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        className={cn(
          fieldBase,
          "h-10 cursor-pointer appearance-none pe-9",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <LuChevronDown
        className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
        strokeWidth={1.75}
      />
    </div>
  );
}

export function SearchInput({
  className,
  wrapperClassName,
  ...props
}: ComponentProps<"input"> & { wrapperClassName?: string }) {
  return (
    <div className={cn("group/search relative", wrapperClassName)}>
      <LuSearch
        className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-[color,scale] duration-200 group-focus-within/search:scale-110 group-focus-within/search:text-primary"
        aria-hidden="true"
        strokeWidth={1.75}
      />
      <Input className={cn("ps-9", className)} type="search" {...props} />
    </div>
  );
}

export function Checkbox({
  label,
  className,
  ...props
}: ComponentProps<"input"> & { label?: ReactNode }) {
  const id = props.id;
  return (
    <label
      htmlFor={id}
      className={cn("flex cursor-pointer items-center gap-2.5 text-sm text-foreground", className)}
    >
      <span className="relative inline-flex h-4 w-4 shrink-0">
        <input
          type="checkbox"
          id={id}
          className="su-checkbox peer h-4 w-4 cursor-pointer appearance-none rounded border border-border-strong bg-surface transition-colors checked:border-secondary checked:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background"
          {...props}
        />
        {/* Tick draws itself in when checked (see .su-check-tick in globals.css). */}
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="su-check-tick pointer-events-none absolute inset-0 h-4 w-4 text-white"
        >
          <path d="M4 8.5 6.8 11.2 12 5.4" pathLength={1} />
        </svg>
      </span>
      {label ? <span>{label}</span> : null}
    </label>
  );
}

export function SwitchField({
  label,
  description,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-1">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {description ? (
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <SwitchPrimitive
        checked={checked}
        onCheckedChange={onChange}
        disabled={disabled}
        aria-label={label}
      />
    </div>
  );
}
