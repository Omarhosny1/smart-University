import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

export function BrandMark({
  className,
  size = 36,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-gradient-to-br from-primary to-sidebar-deep text-white shadow-sm ring-1 ring-white/20",
        className,
      )}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span className="absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-gold/90 to-transparent" />
      <Icon name="graduation-cap" size={size * 0.56} className="relative text-white" />
    </span>
  );
}

export function BrandLockup({
  href = "/login",
  inverted = false,
  subtitle,
  onClick,
  className,
}: {
  href?: string;
  inverted?: boolean;
  subtitle?: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn("group flex min-w-0 items-center gap-2.5 rounded-lg", className)}
    >
      <BrandMark />
      <span className="min-w-0">
        <span
          className={cn(
            "block truncate text-[13px] font-semibold leading-tight tracking-tight",
            inverted ? "text-white" : "text-foreground",
          )}
        >
          Smart University
        </span>
        <span
          className={cn(
            "mt-0.5 block truncate text-[9px] font-medium uppercase leading-none tracking-[0.16em]",
            inverted ? "text-sidebar-muted" : "text-muted-foreground",
          )}
        >
          {subtitle ?? "Academic Management"}
        </span>
      </span>
    </Link>
  );
}
