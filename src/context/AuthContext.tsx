"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import { mockUser } from "@/data/mock";

export type UserRole = "admin" | "volunteer" | "participant" | "core";

export type AppUser = {
  id: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  badgeLevel?: "bronze" | "silver" | "gold" | "platinum";
  followers?: number;
  epaScore?: number;
  bio?: string;
};

type AuthContextValue = {
  user: AppUser | null;
  isOnboarded: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (role: UserRole, email: string, password: string) => Promise<void>;
  completeOnboarding: (profile: Partial<AppUser>) => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const FAKE_USER: AppUser = mockUser;

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [isOnboarded, setIsOnboarded] = useState<boolean>(false);

  async function login(email: string, password: string) {
    await new Promise((r) => setTimeout(r, 400));
    setUser({ ...FAKE_USER });
    setIsOnboarded(true);
  }

  async function signup(role: UserRole, email: string, password: string) {
    await new Promise((r) => setTimeout(r, 500));
    setUser({ ...FAKE_USER, role, name: "New User" });
    setIsOnboarded(false);
  }

  function logout() {
    setUser(null);
    setIsOnboarded(false);
  }

  function completeOnboarding(profile: Partial<AppUser>) {
    setUser((prev) => (prev ? { ...prev, ...profile } : prev));
    setIsOnboarded(true);
  }

  const value = useMemo(
    () => ({ user, isOnboarded, login, logout, signup, completeOnboarding }),
    [user, isOnboarded]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}


