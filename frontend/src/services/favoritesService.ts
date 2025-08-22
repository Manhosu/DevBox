import { supabase } from '../config/supabase';
import type { Tool } from '../data/tools';

export interface Favorite {
  id: string;
  user_id: string;
  tool_id: string;
  created_at: string;
  tool?: Tool; // Dados da ferramenta quando fazemos join
}

export interface CreateFavoriteData {
  tool_id: string;
}

class FavoritesService {
  /**
   * Buscar favoritos do usuário atual
   */
  async getUserFavorites(): Promise<{ data: Favorite[] | null; error: string | null }> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        return { data: null, error: 'Usuário não autenticado' };
      }

      const { data, error } = await supabase
        .from('favorites')
        .select(`
          *,
          tool:tools(*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro ao buscar favoritos:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao buscar favoritos:', error);
      return { data: null, error: 'Erro inesperado ao buscar favoritos' };
    }
  }

  /**
   * Verificar se uma ferramenta está nos favoritos
   */
  async isFavorite(toolId: string): Promise<{ data: boolean; error: string | null }> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        return { data: false, error: null };
      }

      const { data, error } = await supabase
        .from('favorites')
        .select('id')
        .eq('user_id', user.id)
        .eq('tool_id', toolId)
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
        console.error('Erro ao verificar favorito:', error);
        return { data: false, error: error.message };
      }

      return { data: !!data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao verificar favorito:', error);
      return { data: false, error: 'Erro inesperado ao verificar favorito' };
    }
  }

  /**
   * Adicionar ferramenta aos favoritos
   */
  async addFavorite(toolId: string): Promise<{ data: Favorite | null; error: string | null }> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        return { data: null, error: 'Usuário não autenticado' };
      }

      // Verificar se já está nos favoritos
      const { data: existing } = await supabase
        .from('favorites')
        .select('id')
        .eq('user_id', user.id)
        .eq('tool_id', toolId)
        .single();

      if (existing) {
        return { data: null, error: 'Ferramenta já está nos favoritos' };
      }

      const { data, error } = await supabase
        .from('favorites')
        .insert([{
          user_id: user.id,
          tool_id: toolId
        }])
        .select(`
          *,
          tool:tools(*)
        `)
        .single();

      if (error) {
        console.error('Erro ao adicionar favorito:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao adicionar favorito:', error);
      return { data: null, error: 'Erro inesperado ao adicionar favorito' };
    }
  }

  /**
   * Remover ferramenta dos favoritos
   */
  async removeFavorite(toolId: string): Promise<{ error: string | null }> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        return { error: 'Usuário não autenticado' };
      }

      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('tool_id', toolId);

      if (error) {
        console.error('Erro ao remover favorito:', error);
        return { error: error.message };
      }

      return { error: null };
    } catch (error) {
      console.error('Erro inesperado ao remover favorito:', error);
      return { error: 'Erro inesperado ao remover favorito' };
    }
  }

  /**
   * Alternar favorito (adicionar se não existe, remover se existe)
   */
  async toggleFavorite(toolId: string): Promise<{ data: { isFavorite: boolean } | null; error: string | null }> {
    try {
      const { data: isFav, error: checkError } = await this.isFavorite(toolId);
      
      if (checkError) {
        return { data: null, error: checkError };
      }

      if (isFav) {
        const { error } = await this.removeFavorite(toolId);
        if (error) {
          return { data: null, error };
        }
        return { data: { isFavorite: false }, error: null };
      } else {
        const { error } = await this.addFavorite(toolId);
        if (error) {
          return { data: null, error };
        }
        return { data: { isFavorite: true }, error: null };
      }
    } catch (error) {
      console.error('Erro inesperado ao alternar favorito:', error);
      return { data: null, error: 'Erro inesperado ao alternar favorito' };
    }
  }

  /**
   * Contar total de favoritos do usuário
   */
  async getFavoritesCount(): Promise<{ data: number | null; error: string | null }> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        return { data: 0, error: null };
      }

      const { count, error } = await supabase
        .from('favorites')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);

      if (error) {
        console.error('Erro ao contar favoritos:', error);
        return { data: null, error: error.message };
      }

      return { data: count || 0, error: null };
    } catch (error) {
      console.error('Erro inesperado ao contar favoritos:', error);
      return { data: null, error: 'Erro inesperado ao contar favoritos' };
    }
  }
}

export const favoritesService = new FavoritesService();