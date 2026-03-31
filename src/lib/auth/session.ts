import { AuthUser } from "@/src/types/auth";
import { tokenStorage } from "./token";

export interface SessionData {
  access: string;
  refresh: string;
  user: AuthUser;
}

export const sessionManager = {
  setSession: ({ access, refresh, user }: SessionData) => {
    tokenStorage.setAccessToken(access);
    tokenStorage.setRefreshToken(refresh);
    tokenStorage.setUser(user);
  },

  clearSession: () => {
    tokenStorage.clear();
  },

  getCurrentUser: () => {
    return tokenStorage.getUser();
  },

  getAccessToken: () => {
    return tokenStorage.getAccessToken();
  },

  isAuthenticated: () => {
    return Boolean(tokenStorage.getAccessToken());
  },
};