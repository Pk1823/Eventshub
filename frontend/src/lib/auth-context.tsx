"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import * as api from "./api";

export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  skills: string[];
  interests: string[];
  avatar?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string,
  ) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const TOKEN_KEY = "eventshub_token";
const USER_KEY = "eventshub_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem(TOKEN_KEY);
    const storedUser = localStorage.getItem(USER_KEY);

    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser) as AuthUser);
        api.setAuthToken(storedToken);
      } catch {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
      }
    }
    setLoading(false);
  }, []);

  const persistAuth = useCallback((authUser: AuthUser, authToken: string) => {
    setUser(authUser);
    setToken(authToken);
    localStorage.setItem(TOKEN_KEY, authToken);
    localStorage.setItem(USER_KEY, JSON.stringify(authUser));
    api.setAuthToken(authToken);
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const data = await api.login(email, password);
      const authUser: AuthUser = {
        _id: data._id,
        name: data.name,
        email: data.email,
        skills: data.skills ?? [],
        interests: data.interests ?? [],
        avatar: data.avatar,
      };
      persistAuth(authUser, data.token);
      router.push("/dashboard");
    },
    [persistAuth, router],
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      const data = await api.register(name, email, password);
      const authUser: AuthUser = {
        _id: data._id,
        name: data.name,
        email: data.email,
        skills: data.skills ?? [],
        interests: data.interests ?? [],
        avatar: data.avatar,
      };
      persistAuth(authUser, data.token);
      router.push("/dashboard");
    },
    [persistAuth, router],
  );

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    api.setAuthToken(null);
    router.push("/login");
  }, [router]);

  const refreshUser = useCallback(async () => {
    if (!token) return;
    try {
      const me = await api.getMe();
      const authUser: AuthUser = {
        _id: me._id,
        name: me.name,
        email: me.email,
        skills: me.skills ?? [],
        interests: me.interests ?? [],
        avatar: me.avatar,
      };
      setUser(authUser);
      localStorage.setItem(USER_KEY, JSON.stringify(authUser));
    } catch {
      logout();
    }
  }, [token, logout]);

  const value = useMemo(
    () => ({ user, token, loading, login, register, logout, refreshUser }),
    [user, token, loading, login, register, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}
