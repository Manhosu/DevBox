import { create } from 'zustand';
import * as Types from '../types/index';
type ToolsState = Types.ToolsState;
import { toolsAPI } from '../utils/api';

export const useToolsStore = create<ToolsState>((set, get) => ({
  tools: [],
  favorites: [],

  fetchTools: async () => {
    try {
      const response = await toolsAPI.getAll();
      set({ tools: response.data });
    } catch (error) {
      console.error('Failed to fetch tools:', error);
    }
  },

  fetchFavorites: async () => {
    try {
      const response = await toolsAPI.getFavorites();
      set({ favorites: response.data });
    } catch (error) {
      console.error('Failed to fetch favorites:', error);
    }
  },

  toggleFavorite: async (toolId: string) => {
    try {
      const response = await toolsAPI.toggleFavorite(toolId);
      const { favorited } = response.data;
      
      const { tools, favorites } = get();
      const tool = tools.find(t => t.id === toolId);
      
      if (tool) {
        if (favorited) {
          set({ favorites: [...favorites, tool] });
        } else {
          set({ favorites: favorites.filter(f => f.id !== toolId) });
        }
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    }
  },
}));