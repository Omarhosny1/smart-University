"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/components/providers/locale-provider";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { navByRole, roleProfiles, type Role } from "@/lib/nav";
import { cn } from "@/lib/cn";

export function CommandPalette({
  open,
  onOpenChange,
  role,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  role: Role;
}) {
  const { t } = useLocale();
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleOpenChange = (next: boolean) => {
    if (!next) setQuery("");
    onOpenChange(next);
  };

  const entries = useMemo(
    () =>
      navByRole[role].flatMap((group) =>
        group.items.map((item) => ({
          ...item,
          groupKey: group.labelKey,
          label: t(item.labelKey),
          group: t(group.labelKey),
        })),
      ),
    [role, t],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return entries;
    return entries.filter(
      (entry) =>
        entry.label.toLowerCase().includes(needle) ||
        entry.group.toLowerCase().includes(needle),
    );
  }, [entries, query]);

  const go = (href: string) => {
    handleOpenChange(false);
    router.push(href);
  };

  return (
    <Modal
      open={open}
      onOpenChange={handleOpenChange}
      title={t("topbar.commandTitle")}
      description={`${t(roleProfiles[role].portalKey)} · ${t("topbar.term")}`}
      size="md"
    >
      <div className="space-y-3">
        <Input
          data-autofocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && filtered[0]) go(filtered[0].href);
          }}
          placeholder={t("topbar.commandPlaceholder")}
          aria-label={t("common.search")}
        />
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {t("topbar.commandEmpty")}
          </p>
        ) : (
          <ul className="-mx-1 max-h-[46vh] space-y-0.5 overflow-y-auto px-1">
            {filtered.map((entry) => (
              <li key={entry.href}>
                <button
                  type="button"
                  onClick={() => go(entry.href)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-2.5 py-2.5 text-start transition-colors hover:bg-surface-muted focus-visible:outline-none",
                  )}
                >
                  <span className="icon-tile flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-muted-foreground">
                    <Icon name={entry.icon} size={16} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {entry.label}
                    </span>
                    <span className="block truncate text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                      {entry.group}
                    </span>
                  </span>
                  <Icon name="arrow-right" size={14} className="shrink-0 text-muted-foreground rtl:rotate-180" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Modal>
  );
}
