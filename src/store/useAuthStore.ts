import { create } from 'zustand';
import { supabase, UserProfile } from '../lib/supabase';
import { User } from '@supabase/supabase-js';

interface AuthStore {
  user: User | null;
  profile: UserProfile | null;
  isLoading: boolean;
  showAuthModal: boolean;
  authMode: 'login' | 'signup';
  initialize: () => Promise<void>;
  signUp: (email: string, password: string, fullName?: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  fetchProfile: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ error: any }>;
  openAuthModal: (mode: 'login' | 'signup') => void;
  closeAuthModal: () => void;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  profile: null,
  isLoading: true,
  showAuthModal: false,
  authMode: 'login',

  initialize: async () => {
    set({ isLoading: true });

    const { data: { session } } = await supabase.auth.getSession();
    set({ user: session?.user ?? null });

    if (session?.user) {
      await get().fetchProfile();
    }

    supabase.auth.onAuthStateChange((_event, session) => {
      (async () => {
        set({ user: session?.user ?? null });
        if (session?.user) {
          await get().fetchProfile();
        } else {
          set({ profile: null });
        }
      })();
    });

    set({ isLoading: false });
  },

  signUp: async (email: string, password: string, fullName?: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (!error && data.user) {
      await supabase.from('user_profiles').insert({
        id: data.user.id,
        full_name: fullName,
      });

      set({ showAuthModal: false });
    }

    return { error };
  },

  signIn: async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (!error) {
      set({ showAuthModal: false });
    }

    return { error };
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null, profile: null });
  },

  fetchProfile: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    if (data) {
      set({ profile: data });
    } else {
      await supabase.from('user_profiles').insert({ id: user.id });
      await get().fetchProfile();
    }
  },

  updateProfile: async (updates: Partial<UserProfile>) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: new Error('Not authenticated') };

    const { error } = await supabase
      .from('user_profiles')
      .update(updates)
      .eq('id', user.id);

    if (!error) {
      await get().fetchProfile();
    }

    return { error };
  },

  openAuthModal: (mode: 'login' | 'signup') => {
    set({ showAuthModal: true, authMode: mode });
  },

  closeAuthModal: () => {
    set({ showAuthModal: false });
  },
}));
