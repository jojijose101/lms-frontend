import { UserRole } from "@/src/types/auth";

export const roleRouteMap: Record<UserRole, string> = {
  admin: "/admin",
  trainer: "/trainer",
  student: "/student",
};

export function getDefaultRouteForRole(role: UserRole) {
  return roleRouteMap[role];
}