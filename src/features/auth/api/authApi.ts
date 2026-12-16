import axios from "axios";
import { api } from "@/shared/api/axios";
import { env } from "@/shared/config/env";
import type {
  AuthUser,
  LoginCredentials,
  LoginResponse,
  RegisterCredentials,
} from "../types/auth.types";

const refreshClient = axios.create({
  baseURL: env.apiUrl,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

export const authApi = {
  async me(): Promise<AuthUser> {
    const { data } = await api.get<{ user: AuthUser }>("/auth/me");
    return data.user;
  },

  async login(credentials: LoginCredentials): Promise<AuthUser> {
    const { data } = await api.post<LoginResponse>("/auth/login", credentials);
    return data.user;
  },

  async register(credentials: RegisterCredentials): Promise<AuthUser> {
    const { data } = await api.post<LoginResponse>(
      "/auth/register",
      credentials,
    );

    return data.user;
  },

  async logout(): Promise<void> {
    await api.post("/auth/logout");
  },

  async refresh(): Promise<void> {
    await refreshClient.post("/auth/refresh");
  },
};
