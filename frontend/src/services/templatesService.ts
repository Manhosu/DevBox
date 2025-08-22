import { supabase } from '../config/supabase';

export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  tech_stack: string[];
  github_url: string;
  demo_url?: string;
  image_url?: string;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateTemplateData {
  name: string;
  description: string;
  category: string;
  tech_stack: string[];
  github_url: string;
  demo_url?: string;
  image_url?: string;
  is_featured?: boolean;
}

export interface UpdateTemplateData extends Partial<CreateTemplateData> {
  id: string;
}

class TemplatesService {
  /**
   * Buscar todos os templates
   */
  async getTemplates(): Promise<{ data: Template[] | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('templates')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro ao buscar templates:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao buscar templates:', error);
      return { data: null, error: 'Erro inesperado ao buscar templates' };
    }
  }

  /**
   * Buscar templates em destaque
   */
  async getFeaturedTemplates(): Promise<{ data: Template[] | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('templates')
        .select('*')
        .eq('is_featured', true)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro ao buscar templates em destaque:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao buscar templates em destaque:', error);
      return { data: null, error: 'Erro inesperado ao buscar templates em destaque' };
    }
  }

  /**
   * Buscar templates por categoria
   */
  async getTemplatesByCategory(category: string): Promise<{ data: Template[] | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('templates')
        .select('*')
        .eq('category', category)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro ao buscar templates por categoria:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao buscar templates por categoria:', error);
      return { data: null, error: 'Erro inesperado ao buscar templates por categoria' };
    }
  }

  /**
   * Buscar template por ID
   */
  async getTemplateById(id: string): Promise<{ data: Template | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('templates')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Erro ao buscar template:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao buscar template:', error);
      return { data: null, error: 'Erro inesperado ao buscar template' };
    }
  }

  /**
   * Criar novo template (requer autenticação)
   */
  async createTemplate(templateData: CreateTemplateData): Promise<{ data: Template | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('templates')
        .insert([templateData])
        .select()
        .single();

      if (error) {
        console.error('Erro ao criar template:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao criar template:', error);
      return { data: null, error: 'Erro inesperado ao criar template' };
    }
  }

  /**
   * Atualizar template (requer autenticação)
   */
  async updateTemplate(templateData: UpdateTemplateData): Promise<{ data: Template | null; error: string | null }> {
    try {
      const { id, ...updateData } = templateData;
      
      const { data, error } = await supabase
        .from('templates')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Erro ao atualizar template:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao atualizar template:', error);
      return { data: null, error: 'Erro inesperado ao atualizar template' };
    }
  }

  /**
   * Deletar template (requer autenticação)
   */
  async deleteTemplate(id: string): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase
        .from('templates')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Erro ao deletar template:', error);
        return { error: error.message };
      }

      return { error: null };
    } catch (error) {
      console.error('Erro inesperado ao deletar template:', error);
      return { error: 'Erro inesperado ao deletar template' };
    }
  }

  /**
   * Buscar templates com filtro de texto
   */
  async searchTemplates(query: string): Promise<{ data: Template[] | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('templates')
        .select('*')
        .or(`name.ilike.%${query}%,description.ilike.%${query}%,category.ilike.%${query}%`)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro ao buscar templates:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao buscar templates:', error);
      return { data: null, error: 'Erro inesperado ao buscar templates' };
    }
  }

  /**
   * Buscar templates por tecnologia
   */
  async getTemplatesByTech(tech: string): Promise<{ data: Template[] | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('templates')
        .select('*')
        .contains('tech_stack', [tech])
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro ao buscar templates por tecnologia:', error);
        return { data: null, error: error.message };
      }

      return { data, error: null };
    } catch (error) {
      console.error('Erro inesperado ao buscar templates por tecnologia:', error);
      return { data: null, error: 'Erro inesperado ao buscar templates por tecnologia' };
    }
  }
}

export const templatesService = new TemplatesService();