// src/hooks/useAuth.tsx
// Drop this into your hooks/ folder — replaces your existing useAuth

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { User } from "firebase/auth";
import {
  registerUser,
  loginUser,
  logoutUser,
  resetUserPassword,
  onAuthChange,
} from "../lib/authService";
import {
  getUserProfile,
  saveDestinationForUser,
  unsaveDestinationForUser,
} from "../lib/firestoreService";

// ─── Context type ─────────────────────────────────────────────

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  savedDestinations: string[];

  // Auth actions
  signup: (email: string, password: string, name: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;

  // Destination saving
  saveDestination: (id: string) => Promise<void>;
  unsaveDestination: (id: string) => Promise<void>;
}

// ─── Context ──────────────────────────────────────────────────

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function useAuth(): AuthContextType {
  return useContext(AuthContext);
}

// ─── Provider ─────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [savedDestinations, setSavedDestinations] = useState<string[]>([]);

  // ── Auth actions ────────────────────────────────────────────

  async function signup(email: string, password: string, name: string) {
    await registerUser(email, password, name);
  }

  async function login(email: string, password: string) {
    await loginUser(email, password);
  }

  async function logout() {
    await logoutUser();
    setSavedDestinations([]);
  }

  async function resetPassword(email: string) {
    await resetUserPassword(email);
  }

  // ── Destination saving ──────────────────────────────────────

  async function saveDestination(destinationId: string) {
    if (!currentUser) return;
    await saveDestinationForUser(currentUser.uid, destinationId);
    setSavedDestinations((prev) => [...new Set([...prev, destinationId])]);
  }

  async function unsaveDestination(destinationId: string) {
    if (!currentUser) return;
    await unsaveDestinationForUser(currentUser.uid, destinationId);
    setSavedDestinations((prev) => prev.filter((id) => id !== destinationId));
  }

  // ── Auth state listener ─────────────────────────────────────

  useEffect(() => {
    const unsubscribe = onAuthChange(async (user) => {
      setCurrentUser(user);

      if (user) {
        try {
          const profile = await getUserProfile(user.uid);
          setSavedDestinations(profile?.savedDestinations ?? []);
        } catch (e) {
          console.error("Error loading user profile:", e);
          setSavedDestinations([]);
        }
      } else {
        setSavedDestinations([]);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // ── Context value ───────────────────────────────────────────

  const value: AuthContextType = {
    currentUser,
    loading,
    savedDestinations,
    signup,
    login,
    logout,
    resetPassword,
    saveDestination,
    unsaveDestination,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
