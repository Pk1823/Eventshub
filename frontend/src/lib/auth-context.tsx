"use client";

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from "firebase/auth";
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
import {
  createGoogleProvider,
  getFirebaseAuth,
  isFirebaseConfigured,
} from "./firebase";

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
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const TOKEN_KEY = "eventshub_token";
const USER_KEY = "eventshub_user";

function mapFirebaseUser(fbUser: FirebaseUser): AuthUser {
  return {
    _id: fbUser.uid,
    name: fbUser.displayName || fbUser.email?.split("@")[0] || "User",
    email: fbUser.email || "",
    skills: [],
    interests: [],
    avatar: fbUser.photoURL || undefined,
  };
}

function formatFirebaseAuthError(error: unknown, fallback: string): Error {
  if (error && typeof error === "object" && "code" in error) {
    const code = String((error as { code: unknown }).code);
    switch (code) {
      case "auth/invalid-credential":
      case "auth/user-not-found":
      case "auth/wrong-password":
        return new Error("Invalid email or password.");
      case "auth/email-already-in-use":
        return new Error("An account with this email already exists.");
      case "auth/weak-password":
        return new Error("Password should be at least 6 characters.");
      case "auth/invalid-email":
        return new Error("Please enter a valid email address.");
      case "auth/popup-closed-by-user":
      case "auth/cancelled-popup-request":
        return new Error("Google sign-in was cancelled.");
      case "auth/popup-blocked":
        return new Error("Pop-up was blocked by your browser. Please allow pop-ups and try again.");
      case "auth/unauthorized-domain":
        return new Error(
          "This domain is not authorized in Firebase Auth. Add it in Firebase Console → Authentication → Settings → Authorized domains.",
        );
      case "auth/operation-not-allowed":
        return new Error(
          "This sign-in method is not enabled in Firebase Authentication.",
        );
      case "auth/network-request-failed":
        return new Error("Network error. Please check your connection and try again.");
      case "auth/too-many-requests":
        return new Error("Too many attempts. Please wait a moment and try again.");
      default:
        break;
    }
  }
  return error instanceof Error ? error : new Error(fallback);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  const persistAuth = useCallback((authUser: AuthUser, authToken: string) => {
    setUser(authUser);
    setToken(authToken);
    localStorage.setItem(TOKEN_KEY, authToken);
    localStorage.setItem(USER_KEY, JSON.stringify(authUser));
    api.setAuthToken(authToken);
  }, []);

  const clearAuth = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    api.setAuthToken(null);
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      api.setAuthToken(null);
      return;
    }

    const auth = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          const idToken = await fbUser.getIdToken();
          persistAuth(mapFirebaseUser(fbUser), idToken);
        } catch {
          clearAuth();
        }
      } else {
        clearAuth();
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [persistAuth, clearAuth]);

  const login = useCallback(
    async (email: string, password: string) => {
      try {
        const auth = getFirebaseAuth();
        const credential = await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password,
        );
        const idToken = await credential.user.getIdToken();
        persistAuth(mapFirebaseUser(credential.user), idToken);
        router.push("/dashboard");
      } catch (error) {
        throw formatFirebaseAuthError(error, "Sign in failed");
      }
    },
    [persistAuth, router],
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      try {
        const auth = getFirebaseAuth();
        const credential = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password,
        );
        const trimmedName = name.trim();
        if (trimmedName) {
          await updateProfile(credential.user, { displayName: trimmedName });
        }
        const idToken = await credential.user.getIdToken(true);
        const authUser: AuthUser = {
          ...mapFirebaseUser(credential.user),
          name: trimmedName || mapFirebaseUser(credential.user).name,
        };
        persistAuth(authUser, idToken);
        router.push("/dashboard");
      } catch (error) {
        throw formatFirebaseAuthError(error, "Registration failed");
      }
    },
    [persistAuth, router],
  );

  const loginWithGoogle = useCallback(async () => {
    try {
      const auth = getFirebaseAuth();
      const credential = await signInWithPopup(auth, createGoogleProvider());
      const idToken = await credential.user.getIdToken();
      persistAuth(mapFirebaseUser(credential.user), idToken);
      router.push("/dashboard");
    } catch (error) {
      throw formatFirebaseAuthError(error, "Google sign-in failed");
    }
  }, [persistAuth, router]);

  const logout = useCallback(async () => {
    if (isFirebaseConfigured) {
      await signOut(getFirebaseAuth()).catch(() => undefined);
    }
    clearAuth();
    router.push("/login");
  }, [clearAuth, router]);

  const refreshUser = useCallback(async () => {
    if (!isFirebaseConfigured) return;
    const auth = getFirebaseAuth();
    const current = auth.currentUser;
    if (!current) {
      clearAuth();
      return;
    }
    try {
      await current.reload();
      const idToken = await current.getIdToken(true);
      persistAuth(mapFirebaseUser(current), idToken);
    } catch {
      await logout();
    }
  }, [clearAuth, persistAuth, logout]);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      register,
      loginWithGoogle,
      logout,
      refreshUser,
    }),
    [user, token, loading, login, register, loginWithGoogle, logout, refreshUser],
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
