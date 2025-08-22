import { useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';

/**
 * Hook para inicializar a autenticação do Supabase
 * Deve ser usado no componente raiz da aplicação
 */
export const useAuthInit = () => {
  const initialize = useAuthStore((state) => state.initialize);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return {
    isLoading,
    error
  };
};