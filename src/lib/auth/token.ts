import Cookies from "js-cookie";
import { AuthUser } from "@/types/auth";
import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY, USER_KEY } from "./constants";

export const tokenStorage = {
  getAccessToken: () => Cookies.get(ACCESS_TOKEN_KEY),

  setAccessToken: (token: string) =>
    Cookies.set(ACCESS_TOKEN_KEY, token, {
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    }),

  removeAccessToken: () => Cookies.remove(ACCESS_TOKEN_KEY),

  getRefreshToken: () => Cookies.get(REFRESH_TOKEN_KEY),

  setRefreshToken: (token: string) =>
    Cookies.set(REFRESH_TOKEN_KEY, token, {
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    }),

  removeRefreshToken: () => Cookies.remove(REFRESH_TOKEN_KEY),

  getUser: (): AuthUser | null => {
    const raw = Cookies.get(USER_KEY);
    if (!raw) return null;

    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  },

  setUser: (user: AuthUser) =>
    Cookies.set(USER_KEY, JSON.stringify(user), {
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    }),

  removeUser: () => Cookies.remove(USER_KEY),

  clear: () => {
    Cookies.remove(ACCESS_TOKEN_KEY);
    Cookies.remove(REFRESH_TOKEN_KEY);
    Cookies.remove(USER_KEY);
  },
};