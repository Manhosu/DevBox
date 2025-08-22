import { supabase } from '../config/supabase';
import type { User, Session } from '@supabase/supabase-js';

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
}

export interface AuthResponse {
  user: AuthUser | null;
  session: Session | null;
  error: string | null;
}

class SupabaseAuthService {
  // Registrar novo usuário
  async register(email: string, password: string, name: string): Promise<AuthResponse> {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name
          }
        }
      });

      if (error) {
        return { user: null, session: null, error: error.message || 'Erro no registro' };
      }

      const user = data.user ? {
        id: data.user.id,
        email: data.user.email!,
        name: data.user.user_metadata?.name || name
      } : null;

      return { user, session: data.session, error: null };
    } catch (error: any) {
      return { user: null, session: null, error: error.message || 'Erro inesperado ao registrar usuário' };
    }
  }

  // Login do usuário
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        return { user: null, session: null, error: error.message };
      }

      const user = data.user ? {
        id: data.user.id,
        email: data.user.email!,
        name: data.user.user_metadata?.name
      } : null;

      return { user, session: data.session, error: null };
    } catch (error) {
      return { user: null, session: null, error: 'Erro ao fazer login' };
    }
  }

  // Logout do usuário
  async logout(): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.auth.signOut();
      return { error: error?.message || null };
    } catch (error) {
      return { error: 'Erro ao fazer logout' };
    }
  }

  // Obter usuário atual
  async getCurrentUser(): Promise<AuthUser | null> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) return null;

      return {
        id: user.id,
        email: user.email!,
        name: user.user_metadata?.name
      };
    } catch (error) {
      return null;
    }
  }

  // Obter sessão atual
  async getCurrentSession(): Promise<Session | null> {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      return session;
    } catch (error) {
      return null;
    }
  }

  // Escutar mudanças de autenticação
  onAuthStateChange(callback: (user: AuthUser | null, session: Session | null) => void) {
    return supabase.auth.onAuthStateChange((event, session) => {
      const user = session?.user ? {
        id: session.user.id,
        email: session.user.email!,
        name: session.user.user_metadata?.name
      } : null;

      callback(user, session);
    });
  }
}

export const supabaseAuth = new SupabaseAuthService();
export default supabaseAuth;