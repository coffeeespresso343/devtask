import { supabase } from "@/lib/supabase";
import { toUser, type ProfileRow } from "@/services/mappers";
import type { User } from "@/types";
import { create } from "zustand";
import * as api from "@/services/api";

export type AuthMessage = { kind: "error" | "info"; text: string } | null;

interface AuthState {
  status: "loading" | "signedOut" | "signedIn";
  user: User | null;
  init: () => () => void;
  signIn: (email: string, password: string) => Promise<AuthMessage>;
  signUp: (
    email: string,
    password: string,
    name: string,
  ) => Promise<AuthMessage>;
  signOut: () => Promise<void>;
  updateProfile: (name: string, role: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  status: "loading",
  user: null,
  init: () => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setTimeout(async () => {
        if (!session) {
          set({ status: "signedOut", user: null });
          return;
        }

        const res = await supabase
          .from("profiles")
          .select("*")
          .eq("id", session.user.id)
          .maybeSingle();
        const row = res.data as ProfileRow | null;

        set({
          status: "signedIn",
          user: row
            ? toUser(row)
            : {
                id: session.user.id,
                name: session.user.email ?? "You",
                role: "Developer",
                avatarColor: "#8B5CF6",
              },
        });
      }, 0);
    });
    return () => data.subscription.unsubscribe();
  },

  signIn: async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    return error ? { kind: "error", text: error.message } : null;
  },

  signUp: async (email, password, name) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    });
    if (error) return { kind: "error", text: error.message };
    if (!data.session)
      return {
        kind: "info",
        text: "Check your email to confirm your account, then sign in.",
      };
    return null;
  },

  signOut: async () => {
    await supabase.auth.signOut();
  },

  updateProfile: async (name, role) => {
    const user = get().user;
    if (!user) return;
    await api.updateProfile(user.id, name, role);
    set({ user: { ...user, name, role } });
  },
}));
