"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useTheme } from "@/components/providers/theme-provider";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IconSwap } from "@/components/motion/icon-swap";
import { findNavItem, roleHome, roleLabelKey, roleProfiles, type Role } from "@/lib/nav";
import { roleOrder } from "@/lib/session";
import { cn } from "@/lib/cn";

export function Topbar({
  role,
  pathname,
  onOpenMenu,
  onOpenSearch,
  onRoleChange,
  onSignOut,
}: {
  role: Role;
  pathname: string;
  onOpenMenu: () => void;
  onOpenSearch: () => void;
  onRoleChange: (role: Role) => void;
  onSignOut: () => void;
}) {
  const { t, locale, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const active = findNavItem(role, pathname);
  const profile = roleProfiles[role];
  const pageTitle = active ? t(active.item.labelKey) : t(profile.portalKey);
  const notificationsHref = role === "admin" ? null : `${roleHome[role]}/notifications`;

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close the profile menu when the route changes.
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="flex h-16 items-center gap-2 px-4 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onOpenMenu}
          aria-label={t("topbar.openMenu")}
          aria-controls="portal-sidebar"
        >
          <Icon name="menu" size={19} />
        </Button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            <span className="hidden sm:inline">{t(profile.portalKey)}</span>
            {active ? (
              <>
                <Icon name="chevron-right" size={11} className="hidden sm:block rtl:rotate-180" />
                <span className="truncate">{t(active.group.labelKey)}</span>
              </>
            ) : null}
          </div>
          <h2 className="mt-0.5 truncate text-[13px] font-semibold tracking-tight text-foreground sm:text-sm">
            {pageTitle}
          </h2>
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-xs text-muted-foreground shadow-xs transition-colors hover:border-border-strong hover:text-foreground md:flex"
            aria-label={t("topbar.search")}
            aria-keyshortcuts="Control+K Meta+K"
          >
            <Icon name="search" size={15} />
            <span>{t("topbar.search")}</span>
            <kbd className="ms-3 rounded border border-border bg-surface-muted px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground">
              Ctrl K
            </kbd>
          </button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onOpenSearch}
            aria-label={t("topbar.search")}
          >
            <Icon name="search" size={18} />
          </Button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
            aria-label={t("topbar.theme")}
            title={t("topbar.theme")}
            aria-pressed={theme === "dark"}
          >
            {/* Sun and moon spin past each other when the theme flips. */}
            <IconSwap name={theme === "dark" ? "sun" : "moon"} size={17} />
          </button>
          <button
            type="button"
            onClick={toggleLocale}
            className="flex h-10 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
            aria-label={t("topbar.language")}
            title={t("topbar.language")}
          >
            {/* Flips like a card each time the language changes. */}
            <motion.span
              key={locale}
              className="inline-flex"
              initial={{ rotateY: 180, opacity: 0.4 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Icon name="languages" size={17} />
            </motion.span>
            <span className="hidden sm:inline">{locale === "en" ? "AR" : "EN"}</span>
          </button>

          {notificationsHref ? (
            <Link
              href={notificationsHref}
              className="relative flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
              aria-label={t("topbar.notifications")}
              title={t("topbar.notifications")}
            >
              <Icon name="bell" size={18} className="icon-attention" />
              <span className="absolute end-2 top-2 h-2 w-2 animate-ping rounded-full bg-gold/70 [animation-iteration-count:3]" aria-hidden="true" />
              <span className="absolute end-2 top-2 h-2 w-2 rounded-full border-2 border-background bg-gold" />
            </Link>
          ) : null}

          <span className="mx-1 hidden h-6 w-px bg-border sm:block" aria-hidden="true" />

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label={t("topbar.profile")}
              className={cn(
                "flex items-center gap-2 rounded-full border border-border bg-surface py-1 pe-2 ps-1 shadow-xs transition-colors hover:border-border-strong",
                menuOpen && "border-border-strong bg-surface-muted",
              )}
            >
              <Avatar name={profile.name} initials={profile.initials} size="sm" />
              <span className="hidden text-start lg:block">
                <span className="block max-w-[130px] truncate text-[11px] font-semibold leading-tight text-foreground">
                  {profile.name}
                </span>
                <span className="block text-[9px] leading-tight text-muted-foreground">
                  {t(roleLabelKey[role])}
                </span>
              </span>
              <Icon
                name="chevron-down"
                size={13}
                className={cn("text-muted-foreground transition-transform", menuOpen && "rotate-180")}
              />
            </button>

            <AnimatePresence>
              {menuOpen ? (
                <motion.div
                  role="menu"
                initial={{ opacity: 0, scale: 0.95, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -4, transition: { duration: 0.12 } }}
                transition={{ type: "spring", stiffness: 520, damping: 32 }}
                  aria-label={t("topbar.profile")}
                  className="absolute end-0 top-[calc(100%+8px)] z-50 w-64 origin-top-right overflow-hidden rtl:origin-top-left rounded-xl border border-border bg-surface shadow-pop"
                >
                  <div className="border-b border-border bg-surface-muted/50 px-3 py-2.5">
                    <p className="truncate text-xs font-semibold text-foreground">{profile.name}</p>
                    <p className="truncate text-[10px] text-muted-foreground">{profile.email}</p>
                  </div>
                  <p className="px-3 pb-1 pt-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {t("topbar.switchRole")}
                  </p>
                  <div className="px-1.5 pb-1">
                    {roleOrder.map((item) => {
                      const itemProfile = roleProfiles[item];
                      const current = item === role;
                      return (
                        <button
                          key={item}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setMenuOpen(false);
                            onRoleChange(item);
                          }}
                          className={cn(
                            "flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-start transition-colors hover:bg-surface-muted",
                            current && "bg-surface-muted/70",
                          )}
                        >
                          <Avatar
                            name={itemProfile.name}
                            initials={itemProfile.initials}
                            size="xs"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[11px] font-medium text-foreground">
                              {t(roleLabelKey[item])}
                            </span>
                            <span className="block truncate text-[9px] text-muted-foreground">
                              {t(itemProfile.portalKey)}
                            </span>
                          </span>
                          {current ? <Icon name="check" size={14} className="text-secondary" /> : null}
                        </button>
                      );
                    })}
                  </div>
                  <div className="h-px bg-border" />
                  <div className="p-1.5">
                    <Link
                      href={`${roleHome[role]}/profile`}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-2 py-2 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
                    >
                      <Icon name="user" size={15} />
                      {t("topbar.viewProfile")}
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        onSignOut();
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-start text-[11px] font-medium text-error transition-colors hover:bg-error-soft"
                    >
                      <Icon name="logout" size={15} />
                      {t("topbar.signOut")}
                    </button>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
