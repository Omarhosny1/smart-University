"use client";

import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { AccessDenied } from "@/components/layout/access-denied";
import { CommandPalette } from "@/components/layout/command-palette";
import { PageTransition } from "@/components/motion/page-transition";
import { AssistantWidget } from "@/components/assistant/assistant-widget";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { useLocale } from "@/components/providers/locale-provider";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { roleHome, roleLabelKey, roleProfiles, type Role } from "@/lib/nav";
import { clearStoredRole, getStoredRole, setStoredRole } from "@/lib/session";

export function PortalShellContent({
  role,
  children,
}: {
  role: Role;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLocale();
  const [storedRole, setStoredRoleState] = useState<Role | null | undefined>(undefined);
  const [preview, setPreview] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate stored role after mount to avoid SSR mismatch.
    setStoredRoleState(getStoredRole());
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close transient overlays when the route changes.
    setMobileOpen(false);
    setCommandOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const ready = storedRole !== undefined;
  const signedInRole = storedRole ?? null;
  const mismatch = ready && signedInRole !== role;
  const allowed = ready && (!mismatch || preview);
  const profile = roleProfiles[role];

  const handleSignOut = () => {
    clearStoredRole();
    setStoredRoleState(null);
    setPreview(false);
    router.push("/login");
  };

  const handleRoleChange = (next: Role) => {
    setStoredRole(next);
    setStoredRoleState(next);
    setPreview(false);
    router.push(roleHome[next]);
  };

  const goToDashboard = () => {
    if (signedInRole) {
      router.push(roleHome[signedInRole]);
    } else {
      router.push("/login");
    }
  };

  return (
    <div className="min-h-dvh bg-background">
      <a
        href="#portal-main"
        className="sr-only z-[130] rounded-md bg-surface px-3 py-2 text-sm font-medium text-foreground shadow-pop focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t("common.skipToContent")}
      </a>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#07101d]/55 backdrop-blur-[2px] lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        ) : null}
      </AnimatePresence>

      <Sidebar
        role={role}
        pathname={pathname}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onSignOut={handleSignOut}
      />

      <div className="flex min-h-dvh flex-col lg:ps-[272px]">
        <Topbar
          role={role}
          pathname={pathname}
          onOpenMenu={() => setMobileOpen(true)}
          onOpenSearch={() => setCommandOpen(true)}
          onRoleChange={handleRoleChange}
          onSignOut={handleSignOut}
        />

        <main id="portal-main" tabIndex={-1} className="flex-1 px-4 py-6 outline-none sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[1440px] space-y-6">
            {!ready ? (
              <div className="space-y-6" aria-busy="true" aria-label={t("common.loading")}>
                <div className="space-y-3">
                  <Skeleton className="h-3 w-28" />
                  <Skeleton className="h-8 w-80 max-w-full" />
                  <Skeleton className="h-3 w-96 max-w-full" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <Skeleton key={index} className="h-[132px] w-full rounded-card" />
                  ))}
                </div>
                <Skeleton className="h-[340px] w-full rounded-card" />
              </div>
            ) : !allowed ? (
              <AccessDenied
                actualRole={signedInRole}
                requestedRole={role}
                onPreview={() => setPreview(true)}
                onGoHome={goToDashboard}
                onSignIn={() => router.push("/login")}
              />
            ) : (
              <>
                {mismatch && preview ? (
                  <div
                    role="status"
                    className="flex flex-col gap-3 rounded-xl border border-warning/30 bg-warning-soft px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-2.5">
                      <Icon name="eye" size={17} className="mt-0.5 shrink-0 text-warning" />
                      <div>
                        <p className="text-xs font-semibold text-warning">
                          {t("workspace.previewTitle")} · {t(profile.portalKey)}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-foreground/75">
                          {t("workspace.previewDesc")}
                          {signedInRole
                            ? ` ${t("workspace.signedInAs")} ${t(roleLabelKey[signedInRole])}.`
                            : ""}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setPreview(false)}
                      className="shrink-0 self-start sm:self-auto"
                    >
                      <Icon name="x" size={14} />
                      {t("workspace.exitPreview")}
                    </Button>
                  </div>
                ) : null}
                <PageTransition routeKey={pathname}>{children}</PageTransition>
              </>
            )}
          </div>
        </main>
      </div>

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} role={role} />
      {ready ? <AssistantWidget /> : null}
    </div>
  );
}
