import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { api } from "../lib/api";

type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: "user" | "lecturer";
};

type AuthPayload = {
  token: string;
  user: AuthUser;
};

type AuthContextShape = {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (payload: AuthPayload) => void;
  logout: () => void;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextShape | undefined>(undefined);
const STORAGE_KEY = "physimetric_auth";
const FALLBACK_STORAGE_KEY = "medisight_auth";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(FALLBACK_STORAGE_KEY);
  }, []);

  const login = useCallback((payload: AuthPayload) => {
    setUser(payload.user);
    setToken(payload.token);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, []);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(FALLBACK_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          setToken(parsed.token);
          setUser(parsed.user);
          
          // Verify token is still valid with backend
          try {
            const response = await api.getProfile(parsed.token);
            setUser(response.user);
          } catch (err) {
            if (err instanceof Error && err.message.includes("Session expired")) {
              logout();
            }
          }
        }
      } catch (error) {
        console.warn("Failed to load auth state", error);
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, [logout]);

  useEffect(() => {
    const handleExpired = () => {
      logout();
    };
    window.addEventListener("auth-expired", handleExpired);
    return () => window.removeEventListener("auth-expired", handleExpired);
  }, [logout]);

  const refreshProfile = useCallback(async () => {
    if (!token) return;
    const response = await api.getProfile(token);
    const payload = { token, user: response.user };
    setUser(response.user);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [token]);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      logout,
      refreshProfile,
    }),
    [user, token, loading, login, logout, refreshProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

