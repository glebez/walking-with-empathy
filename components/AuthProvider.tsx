"use client";

import {
  createContext,
  useState,
  useEffect,
  useContext,
  ReactNode,
} from "react";
import { User } from "@supabase/supabase-js";
import { createClient } from "@/utils/supabase/client";

type Profile = {
  first_name?: string;
  last_name?: string;
  avatar_url?: string;
};

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  profile: Profile;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  profile: {},
});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({
  children,
  initialUser,
}: {
  children: ReactNode;
  initialUser: User | null;
}) {
  const [user, setUser] = useState<User | null>(initialUser);
  const [profile, setProfile] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    // Initialize with SSR data
    setUser(initialUser);
    setIsLoading(false);

    // Listen for auth changes on the client
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, [initialUser]);

  useEffect(() => {
    if (!user) {
      setProfile({});
      return;
    }

    const fetchProfile = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (!error) {
        setProfile(data);
      } else {
        console.error(error);
      }
    };

    if (profile?.id === user?.id) return;

    fetchProfile();
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, isLoading, profile }}>
      {children}
    </AuthContext.Provider>
  );
}
