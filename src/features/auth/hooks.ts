"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { loginUser, getCurrentUser, logoutUser } from "./api";
import { LoginPayload } from "@/src/types/auth";
import { sessionManager } from "@/src/lib/auth/session";

export function useLogin() {
  return useMutation({
    mutationFn: (payload: LoginPayload) => loginUser(payload),
    onSuccess: (data) => {
      sessionManager.setSession({
        access: data.access,
        refresh: data.refresh,
        user: data.user,
      });
    },
  });
}

export function useCurrentUser(enabled = true) {
  return useQuery({
    queryKey: ["current-user"],
    queryFn: getCurrentUser,
    enabled,
    staleTime: 1000 * 60 * 5,
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logoutUser,
    onSettled: () => {
      sessionManager.clearSession();
      queryClient.clear();

      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    },
  });
}