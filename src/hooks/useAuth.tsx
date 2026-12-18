import { useState, useEffect, createContext, useContext, ReactNode } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, ownerName: string) => Promise<{ error: Error | null; needsConfirmation?: boolean }>; 
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let version = 0;
    const validateUser = async (nextSession: Session | null) => {
      const current = ++version;
      if (!nextSession) {
        if (active) { setSession(null); setUser(null); setLoading(false); }
        return;
      }
      try {
        const { data, error } = await supabase.auth.getUser();
        if (active && current === version) {
          setSession(error ? null : nextSession);
          setUser(error ? null : data.user);
          setLoading(false);
        }
      } catch {
        if (active && current === version) { setSession(null); setUser(null); setLoading(false); }
      }
    };
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      // Auth calls must run outside the listener's internal lock.
      queueMicrotask(() => { if (active) void validateUser(nextSession); });
    });
    const initialVersion = version;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (active && version === initialVersion) void validateUser(session);
    }).catch(() => { if (active && version === initialVersion) setLoading(false); });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);

  const signUp = async (email: string, password: string, ownerName: string) => {
    const redirectUrl = window.location.origin;
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          owner_name: ownerName,
        },
      },
    });
    
    return { error, needsConfirmation: !data.session };
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    return { error };
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
