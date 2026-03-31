import { api } from "@/src/lib/api/axios";
import {
  LoginPayload,
  LoginResponse,
  RefreshTokenResponse,
  AuthUser,
} from "@/src/types/auth";

export const loginUser = async (
  payload: LoginPayload
): Promise<LoginResponse> => {
  const { data } = await api.post("/auth/login/", payload);
  return data;
};

export const refreshAccessToken = async (
  refresh: string
): Promise<RefreshTokenResponse> => {
  const { data } = await api.post("/auth/token/refresh/", { refresh });
  return data;
};

export const getCurrentUser = async (): Promise<AuthUser> => {
  const { data } = await api.get("/auth/me/");
  return data;
};

export const logoutUser = async (): Promise<void> => {
  await api.post("/auth/logout/");
};