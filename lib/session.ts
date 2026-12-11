import type { Role } from "@/lib/nav";

const ROLE_KEY = "su-role";
export const roleOrder: Role[] = ["student", "doctor", "admin"];

export function isRole(value: string | null): value is Role {
  return value === "student" || value === "doctor" || value === "admin";
}

export function getStoredRole(): Role | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(ROLE_KEY);
    return isRole(value) ? value : null;
  } catch {
    return null;
  }
}

export function setStoredRole(role: Role) {
  try {
    window.localStorage.setItem(ROLE_KEY, role);
  } catch {
    // Session-only when storage is unavailable.
  }
}

export function clearStoredRole() {
  try {
    window.localStorage.removeItem(ROLE_KEY);
  } catch {
    // Nothing else to clear.
  }
}
