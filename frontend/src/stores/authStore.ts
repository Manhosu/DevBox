import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabaseAuth, type AuthUser } from '../services/supabaseAuth';
import type { Session } from '@supabase/supabase-js';

interface AuthState {
  user: AuthUser | null;
  session: Session | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => Promise<void>;
  setUser: (user: AuthUser | null) => void;
  setSession: (session: Session | null) => void;
  setError: (error: string | null) => void;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(persist(
  (set, get) => ({
    user: null,
    session: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,

    login: async (email: string, password: string) => {
      try {
        set({ isLoading: true, error: null });
        const response = await supabaseAuth.login(email, password);
        
        if (response.error) {
          set({ error: response.error, isLoading: false });
          return false;
        }

        if (response.user && response.session) {
          set({ 
            user: response.user, 
            session: response.session,
            isAuthenticated: true,
            isLoading: false,
            error: null
          });
          return true;
        }
        
        return false;
      } catch (error) {
        console.error('Login error:', error);
        set({ error: 'Erro ao fazer login', isLoading: false });
        return false;
      }
    },

    register: async (email: string, password: string, name: string) => {
      try {
        console.log('🔐 AuthStore: Iniciando registro...', { email, name });
        set({ isLoading: true, error: null });
        
        const response = await supabaseAuth.register(email, password, name);
        console.log('📡 AuthStore: Resposta do Supabase:', response);
        
        if (response.error) {
          console.error('❌ AuthStore: Erro no registro:', response.error);
          set({ error: response.error, isLoading: false });
          return false;
        }

        if (response.user && response.session) {
          console.log('✅ AuthStore: Usuário e sessão criados com sucesso');
          console.log('👤 AuthStore: Usuário:', response.user);
          console.log('🔑 AuthStore: Sessão:', !!response.session);
          
          set({ 
            user: response.user, 
            session: response.session,
            isAuthenticated: true,
            isLoading: false,
            error: null
          });
          
          console.log('✅ AuthStore: Estado atualizado, retornando true');
          return true;
        }
        
        console.warn('⚠️ AuthStore: Usuário ou sessão não encontrados na resposta');
        return false;
      } catch (error) {
        console.error('💥 AuthStore: Erro inesperado no registro:', error);
        set({ error: 'Erro ao registrar usuário', isLoading: false });
        return false;
      }
    },

    logout: async () => {
      try {
        set({ isLoading: true });
        await supabaseAuth.logout();
        set({ 
          user: null, 
          session: null, 
          isAuthenticated: false, 
          isLoading: false,
          error: null
        });
      } catch (error) {
        console.error('Logout error:', error);
        set({ error: 'Erro ao fazer logout', isLoading: false });
      }
    },

    setUser: (user: AuthUser | null) => {
      set({ user, isAuthenticated: !!user });
    },

    setSession: (session: Session | null) => {
      set({ session });
    },

    setError: (error: string | null) => {
      set({ error });
    },

    initialize: async () => {
      try {
        set({ isLoading: true });
        
        // Verificar sessão atual
        const session = await supabaseAuth.getCurrentSession();
        const user = await supabaseAuth.getCurrentUser();
        
        set({ 
          user, 
          session, 
          isAuthenticated: !!user, 
          isLoading: false 
        });

        // Escutar mudanças de autenticação
        supabaseAuth.onAuthStateChange((user, session) => {
          set({ 
            user, 
            session, 
            isAuthenticated: !!user,
            isLoading: false
          });
        });
      } catch (error) {
        console.error('Auth initialization error:', error);
        set({ isLoading: false, error: 'Erro ao inicializar autenticação' });
      }
    },
  }),
  {
    name: 'auth-storage',
    partialize: (state) => ({ 
      user: state.user, 
      session: state.session, 
      isAuthenticated: state.isAuthenticated 
    }),
  }
));