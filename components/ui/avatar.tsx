import { cn } from "@/lib/cn";

const tones = [
  "bg-primary/10 text-primary dark:bg-secondary/15 dark:text-secondary",
  "bg-info-soft text-info",
  "bg-success-soft text-success",
  "bg-accent-soft text-accent-strong",
  "bg-error-soft text-error",
  "bg-surface-strong text-foreground",
];

const sizes = {
  xs: "h-7 w-7 text-[10px]",
  sm: "h-8 w-8 text-xs",
  md: "h-9 w-9 text-xs",
  lg: "h-11 w-11 text-sm",
  xl: "h-16 w-16 text-xl",
};

function toneFor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash + name.charCodeAt(i) * (i + 1)) % 997;
  }
  return tones[hash % tones.length];
}

export function Avatar({
  name,
  initials,
  size = "md",
  className,
  ring,
}: {
  name: string;
  initials?: string;
  size?: keyof typeof sizes;
  className?: string;
  ring?: boolean;
}) {
  const text =
    initials ??
    name
      .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.)\s+/i, "")
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");

  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold tracking-wide",
        sizes[size],
        toneFor(name),
        ring && "ring-2 ring-surface",
        className,
      )}
    >
      {text || "?"}
    </span>
  );
}
