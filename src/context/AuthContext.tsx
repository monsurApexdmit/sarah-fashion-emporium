import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { toast } from "@/hooks/use-toast";

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  address?: Address;
  createdAt: string;
}

interface StoredUser extends User {
  password: string; // demo only — obfuscated, NOT secure
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (patch: Partial<Omit<User, "id" | "createdAt">>) => void;
  resetPassword: (email: string, newPassword: string) => Promise<boolean>;
  googleAuth: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_KEY = "sf_users";
const SESSION_KEY = "sf_session_user_id";

const obfuscate = (s: string) => btoa(unescape(encodeURIComponent(s)));

const readUsers = (): StoredUser[] => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
};
const writeUsers = (users: StoredUser[]) =>
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

const stripPassword = ({ password, ...rest }: StoredUser): User => rest;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const id = localStorage.getItem(SESSION_KEY);
    if (id) {
      const found = readUsers().find((u) => u.id === id);
      if (found) setUser(stripPassword(found));
    }
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string) => {
    const users = readUsers();
    const normalized = email.trim().toLowerCase();
    if (users.some((u) => u.email === normalized)) {
      toast({ title: "Account exists", description: "Try logging in instead.", variant: "destructive" });
      return false;
    }
    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalized,
      password: obfuscate(password),
      createdAt: new Date().toISOString(),
    };
    writeUsers([...users, newUser]);
    localStorage.setItem(SESSION_KEY, newUser.id);
    setUser(stripPassword(newUser));
    toast({ title: "Welcome!", description: `Account created for ${newUser.name}.` });
    return true;
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    const found = readUsers().find(
      (u) => u.email === normalized && u.password === obfuscate(password)
    );
    if (!found) {
      toast({ title: "Login failed", description: "Invalid email or password.", variant: "destructive" });
      return false;
    }
    localStorage.setItem(SESSION_KEY, found.id);
    setUser(stripPassword(found));
    toast({ title: "Welcome back", description: `Signed in as ${found.name}.` });
    return true;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    toast({ title: "Signed out" });
  }, []);

  const updateProfile = useCallback(
    (patch: Partial<Omit<User, "id" | "createdAt">>) => {
      if (!user) return;
      const users = readUsers();
      const idx = users.findIndex((u) => u.id === user.id);
      if (idx === -1) return;
      const updated: StoredUser = { ...users[idx], ...patch };
      users[idx] = updated;
      writeUsers(users);
      setUser(stripPassword(updated));
      toast({ title: "Profile updated" });
    },
    [user]
  );

  const googleAuth = useCallback(async () => {
    // Demo-only Google sign-in (no real OAuth — frontend localStorage app).
    // Picks/creates a fixed demo Google user so the experience is repeatable.
    const demoEmail = "demo.google.user@gmail.com";
    const demoName = "Google Demo User";
    const demoAvatar = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(demoName)}&backgroundColor=fbbf24`;
    const users = readUsers();
    let found = users.find((u) => u.email === demoEmail);
    if (!found) {
      found = {
        id: crypto.randomUUID(),
        name: demoName,
        email: demoEmail,
        password: obfuscate(crypto.randomUUID()),
        avatar: demoAvatar,
        createdAt: new Date().toISOString(),
      };
      writeUsers([...users, found]);
    }
    localStorage.setItem(SESSION_KEY, found.id);
    setUser(stripPassword(found));
    toast({ title: "Signed in with Google", description: `Welcome, ${found.name}.` });
    return true;
  }, []);

  const resetPassword = useCallback(async (email: string, newPassword: string) => {
    const users = readUsers();
    const idx = users.findIndex((u) => u.email === email.trim().toLowerCase());
    if (idx === -1) {
      toast({ title: "No account found", variant: "destructive" });
      return false;
    }
    users[idx].password = obfuscate(newPassword);
    writeUsers(users);
    toast({ title: "Password updated", description: "You can now sign in with your new password." });
    return true;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        signup,
        login,
        logout,
        updateProfile,
        resetPassword,
        googleAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
