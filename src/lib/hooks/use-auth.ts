"use client";

import { useMemo } from "react";
import { sessionManager } from "@/src/lib/auth/session";

export function useAuth() {
  const user = sessionManager.getCurrentUser();
  const isAuthenticated = sessionManager.isAuthenticated();

  return useMemo(
    () => ({
      user,
      isAuthenticated,
      role: user?.role ?? null,
    }),
    [user, isAuthenticated]
  );
}