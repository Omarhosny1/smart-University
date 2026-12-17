import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export function BrandMark({
  className,
  size = 40,
  inverted = false,
}: {
  className?: string;
  size?: number;
  inverted?: boolean;
}) {
  return (
    <span
      className={cn(
        "brand-shine relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[12px] ring-1",
        inverted
          ? "bg-white/[0.08] ring-white/15 shadow-[0_1px_2px_rgba(0,0,0,0.25),0_10px_24px_-12px_rgba(0,0,0,0.55)]"
          : "bg-white ring-slate-900/10 shadow-[0_1px_2px_rgba(15,23,42,0.08),0_8px_20px_-10px_rgba(15,23,42,0.28)] dark:bg-white/[0.06] dark:ring-white/12 dark:shadow-[0_1px_2px_rgba(0,0,0,0.35),0_10px_24px_-10px_rgba(0,0,0,0.6)]",
        className,
      )}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span
        className={cn(
          "pointer-events-none absolute inset-0",
          inverted
            ? "bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),rgba(255,255,255,0)_62%)]"
            : "bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.95),rgba(255,255,255,0)_58%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.16),rgba(255,255,255,0)_60%)]",
        )}
      />
      <span className="pointer-events-none absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
      {!inverted ? (
        <Image
          src="/smart-university-logo.svg"
          alt=""
          width={size * 2}
          height={size * 2}
          className="relative h-[82%] w-[82%] object-contain [html.dark_&]:hidden"
          priority
        />
      ) : null}
      <Image
        src="/smart-university-logo-white.svg"
        alt=""
        width={size * 2}
        height={size * 2}
        className={cn(
          "relative h-[82%] w-[82%] object-contain",
          inverted
            ? "drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]"
            : "hidden [html.dark_&]:block drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]",
        )}
        priority
      />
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
      className={cn("group flex min-w-0 items-center gap-3 rounded-lg", className)}
    >
      <BrandMark
        inverted={inverted}
        className="transition-transform duration-200 group-hover:scale-[1.03]"
      />
      <span className="min-w-0 py-0.5">
        <span
          className={cn(
            "block truncate text-[14px] font-semibold leading-tight tracking-[-0.01em]",
            inverted ? "text-white" : "text-foreground",
          )}
        >
          Smart University
        </span>
        <span
          className={cn(
            "mt-1 block truncate text-[9px] font-semibold uppercase leading-none tracking-[0.18em]",
            inverted ? "text-sidebar-muted/90" : "text-muted-foreground",
          )}
        >
          {subtitle ?? "Academic Management"}
        </span>
      </span>
    </Link>
  );
}
