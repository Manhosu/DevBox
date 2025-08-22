import { supabase } from '../config/supabase';

export interface Tool {
  id: string;
  name: string;
  url: string;
  description: string;
  category: string;
  icon: string;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateToolData {
  name: string;
  url: string;
  description: string;
  category: string;
  icon: string;
  is_featured?: boolean;
}

export interface UpdateToolData extends Partial<CreateToolData> {
  id: string;
}

class ToolsService {
  /**
   * Buscar todas as ferramentas
   */
  async getTools(): Promise<{ data: Tool[] | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('tools')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro ao buscar ferramentas:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao buscar ferramentas:', error);
      return { data: null, error: 'Erro inesperado ao buscar ferramentas' };
    }
  }

  /**
   * Buscar ferramentas em destaque
   */
  async getFeaturedTools(): Promise<{ data: Tool[] | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('tools')
        .select('*')
        .eq('is_featured', true)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro ao buscar ferramentas em destaque:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao buscar ferramentas em destaque:', error);
      return { data: null, error: 'Erro inesperado ao buscar ferramentas em destaque' };
    }
  }

  /**
   * Buscar ferramentas por categoria
   */
  async getToolsByCategory(category: string): Promise<{ data: Tool[] | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('tools')
        .select('*')
        .eq('category', category)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro ao buscar ferramentas por categoria:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao buscar ferramentas por categoria:', error);
      return { data: null, error: 'Erro inesperado ao buscar ferramentas por categoria' };
    }
  }

  /**
   * Buscar ferramenta por ID
   */
  async getToolById(id: string): Promise<{ data: Tool | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('tools')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Erro ao buscar ferramenta:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao buscar ferramenta:', error);
      return { data: null, error: 'Erro inesperado ao buscar ferramenta' };
    }
  }

  /**
   * Criar nova ferramenta (requer autenticação)
   */
  async createTool(toolData: CreateToolData): Promise<{ data: Tool | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('tools')
        .insert([toolData])
        .select()
        .single();

      if (error) {
        console.error('Erro ao criar ferramenta:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao criar ferramenta:', error);
      return { data: null, error: 'Erro inesperado ao criar ferramenta' };
    }
  }

  /**
   * Atualizar ferramenta (requer autenticação)
   */
  async updateTool(toolData: UpdateToolData): Promise<{ data: Tool | null; error: string | null }> {
    try {
      const { id, ...updateData } = toolData;
      
      const { data, error } = await supabase
        .from('tools')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Erro ao atualizar ferramenta:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao atualizar ferramenta:', error);
      return { data: null, error: 'Erro inesperado ao atualizar ferramenta' };
    }
  }

  /**
   * Deletar ferramenta (requer autenticação)
   */
  async deleteTool(id: string): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase
        .from('tools')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Erro ao deletar ferramenta:', error);
        return { error: error.message };
      }

      return { error: null };
    } catch (error) {
      console.error('Erro inesperado ao deletar ferramenta:', error);
      return { error: 'Erro inesperado ao deletar ferramenta' };
    }
  }

  /**
   * Buscar ferramentas com filtro de texto
   */
  async searchTools(query: string): Promise<{ data: Tool[] | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('tools')
        .select('*')
        .or(`name.ilike.%${query}%,description.ilike.%${query}%,category.ilike.%${query}%`)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro ao buscar ferramentas:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao buscar ferramentas:', error);
      return { data: null, error: 'Erro inesperado ao buscar ferramentas' };
    }
  }
}

export const toolsService = new ToolsService();