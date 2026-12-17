"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { spring } from "@/components/motion/presets";
import { useLocale } from "@/components/providers/locale-provider";
import { BrandLockup } from "@/components/layout/brand";
import { Avatar } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";
import { findNavItem, navByRole, roleHome, roleLabelKey, roleProfiles, type Role } from "@/lib/nav";
import { cn } from "@/lib/cn";

export function Sidebar({
  role,
  pathname,
  open,
  onClose,
  onSignOut,
}: {
  role: Role;
  pathname: string;
  open: boolean;
  onClose: () => void;
  onSignOut: () => void;
}) {
  const { t } = useLocale();
  const active = findNavItem(role, pathname);
  const profile = roleProfiles[role];
  const groups = navByRole[role];

  return (
    <aside
      id="portal-sidebar"
      aria-label={t("workspace.label")}
      className={cn(
        "fixed inset-y-0 start-0 z-50 flex w-[272px] flex-col border-e border-white/5 bg-sidebar text-sidebar-foreground transition-transform duration-300 ease-out lg:translate-x-0",
        open
          ? "translate-x-0 shadow-pop"
          : "max-lg:-translate-x-full max-lg:rtl:translate-x-full",
      )}
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/8 px-4">
        <BrandLockup
          href={roleHome[role]}
          inverted
          subtitle={t(roleProfiles[role].portalKey)}
          onClick={onClose}
        />
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1.5 text-sidebar-muted transition-colors hover:bg-white/8 hover:text-white lg:hidden"
          aria-label={t("common.close")}
        >
          <Icon name="x" size={16} />
        </button>
      </div>

      <div className="shrink-0 px-3.5 pt-4">
        <div className="rounded-xl border border-white/10 bg-white/[0.045] px-3.5 py-3">
          <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-sidebar-muted/80">
            {t("workspace.label")}
          </p>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            <p className="truncate text-[13px] font-semibold text-white">{t(profile.portalKey)}</p>
          </div>
          <p className="mt-0.5 text-[10px] text-sidebar-muted">
            {t(roleLabelKey[role])} <span className="px-1 text-sidebar-muted/40">·</span>{" "}
            {t("topbar.term")}
          </p>
        </div>
      </div>

      <nav className="mt-4 min-h-0 flex-1 overflow-y-auto px-3 pb-5 [scrollbar-color:rgba(255,255,255,0.18)_transparent]">
        {groups.map((group) => (
          <div key={group.labelKey} className="pb-3">
            <p className="px-3 pb-1.5 pt-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-sidebar-muted/70">
              {t(group.labelKey)}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = active?.item.href === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "group relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors duration-150",
                        isActive
                          ? "text-white"
                          : "text-sidebar-foreground/70 hover:bg-white/[0.055] hover:text-white",
                      )}
                    >
                      {isActive ? (
                        // Shared layoutId: the highlight glides to the new link on navigation.
                        <motion.span
                          layoutId="sidebar-active"
                          transition={spring}
                          className="absolute inset-0 rounded-lg bg-white/10"
                          aria-hidden="true"
                        >
                          <span className="absolute inset-y-1.5 start-0 w-[3px] rounded-full bg-gold" />
                        </motion.span>
                      ) : null}
                      {/* Re-keyed when the link becomes active so the bounce plays on arrival. */}
                      <span key={isActive ? "on" : "off"} className={cn("relative inline-flex shrink-0", isActive && "nav-icon-bounce")}>
                        <Icon
                          name={item.icon}
                          size={17}
                          className={cn(
                            "shrink-0 transition-colors",
                            isActive ? "text-gold" : "text-sidebar-muted/80 group-hover:text-sidebar-foreground",
                          )}
                        />
                      </span>
                      <span className="nav-label relative min-w-0 flex-1 truncate">{t(item.labelKey)}</span>
                      {item.badge ? (
                        <span className="badge-pop numeric relative shrink-0 rounded-full bg-gold/15 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-gold">
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-white/8 p-3">
        <div className="flex items-center gap-2.5 rounded-xl px-2 py-1.5">
          <Avatar
            name={profile.name}
            initials={profile.initials}
            size="sm"
            className="ring-1 ring-white/15"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold text-white">{profile.name}</p>
            <p className="truncate text-[10px] text-sidebar-muted">{profile.email}</p>
          </div>
          <button
            type="button"
            onClick={onSignOut}
            className="rounded-md p-1.5 text-sidebar-muted transition-colors hover:bg-white/8 hover:text-white"
            aria-label={t("topbar.signOut")}
            title={t("topbar.signOut")}
          >
            <Icon name="logout" size={16} />
          </button>
        </div>
        <p className="mt-2 px-2 text-[9px] leading-relaxed text-sidebar-muted/55">
          {t("workspace.prototype")}
        </p>
      </div>
    </aside>
  );
}
