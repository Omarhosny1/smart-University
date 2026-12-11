import { Suspense, type ReactNode } from "react";
import { PortalShellContent } from "./portal-shell-content";
import type { Role } from "@/lib/nav";

export function PortalShell({
  role,
  children,
}: {
  role: Role;
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-background" />}>
      <PortalShellContent role={role}>
        {children}
      </PortalShellContent>
    </Suspense>
  );
}