import React, { useEffect, useState } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/sonner";
import { AuthContext, AuthContextType } from "./auth-context";

interface UserRole {
  id: string;
  user_id: string;
  role: "admin" | "user";
  created_at: string;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const { toast } = useToast();

  // Development mode - provide mock user data
  useEffect(() => {
    if (import.meta.env.DEV) {
      console.log("🚀 Development mode: Setting up mock user data");

      // Mock user data for development
      const mockUser = {
        id: "dev-user-id",
        email: "dev@example.com",
        user_metadata: {
          username: "Dev User",
        },
        app_metadata: {},
        aud: "authenticated",
        created_at: new Date().toISOString(),
        role: "authenticated",
      };

      setUser(mockUser);
      setIsAdmin(true); // Grant admin access in development
      setLoading(false);

      return; // Skip Supabase setup in development
    }
  }, []);

  // Function to fetch user role
  const fetchUserRole = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("user_roles")
        .select("*")
        .eq("user_id", userId)
        .eq("role", "admin")
        .single();

      if (error && error.code !== "PGRST116") {
        console.error("Error fetching user role:", error);
        return false;
      }

      return !!data;
    } catch (error) {
      console.error("Error checking admin role:", error);
      return false;
    }
  };

  useEffect(() => {
    // Setup auth state listener FIRST
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setUser(session?.user ?? null);

      if (event === "SIGNED_IN" && session?.user) {
        // Check if user is admin after sign in
        // Use setTimeout to avoid potential recursion with Supabase auth
        setTimeout(async () => {
          const isUserAdmin = await fetchUserRole(session.user.id);
          setIsAdmin(isUserAdmin);
        }, 0);
      } else if (event === "SIGNED_OUT") {
        // Clear admin status on sign out
        setIsAdmin(false);
      }
    });

    // THEN check for existing session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        const isUserAdmin = await fetchUserRole(session.user.id);
        setIsAdmin(isUserAdmin);
      }

      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
    } catch (error: unknown) {
      toast(error instanceof Error ? error.message : "Error signing in");
      throw error;
    }
  };

  const signUp = async (email: string, password: string, username: string) => {
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username,
          },
        },
      });
      if (error) throw error;
      toast(
        "Registration successful! Please check your email for verification."
      );
    } catch (error: unknown) {
      toast(error instanceof Error ? error.message : "Error signing up");
      throw error;
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error: unknown) {
      toast(error instanceof Error ? error.message : "Error signing out");
      throw error;
    }
  };

  const value: AuthContextType = {
    user,
    session,
    loading,
    isAdmin,
    signIn,
    signUp,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
