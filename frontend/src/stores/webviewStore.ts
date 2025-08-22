import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Tool, tools } from '../data/tools';

interface WebViewState {
  url: string;
  isLoaded: boolean;
  lastAccessed: number;
}

interface WebViewStore {
  activeTool: string | null;
  webViewStates: Record<string, WebViewState>;
  setActiveTool: (toolId: string) => void;
  updateWebViewState: (toolId: string, state: Partial<WebViewState>) => void;
  getWebViewState: (toolId: string) => WebViewState;
  clearWebViewState: (toolId: string) => void;
  getAllTools: () => Tool[];
  getActiveTool: () => Tool | null;
}

const createDefaultWebViewState = (toolId: string): WebViewState => {
  const tool = tools.find(t => t.id === toolId);
  return {
    url: tool?.url || '',
    isLoaded: false,
    lastAccessed: Date.now()
  };
};

export const useWebViewStore = create<WebViewStore>()(
  persist(
    (set, get) => ({
      activeTool: null,
      webViewStates: {},

      setActiveTool: (toolId: string) => {
        set((state) => {
          const newState = { ...state, activeTool: toolId };
          
          // Atualizar o último acesso da ferramenta
          if (!newState.webViewStates[toolId]) {
            newState.webViewStates[toolId] = createDefaultWebViewState(toolId);
          }
          
          newState.webViewStates[toolId] = {
            ...newState.webViewStates[toolId],
            lastAccessed: Date.now()
          };
          
          return newState;
        });
      },

      updateWebViewState: (toolId: string, stateUpdate: Partial<WebViewState>) => {
        set((state) => {
          const currentState = state.webViewStates[toolId] || createDefaultWebViewState(toolId);
          
          return {
            ...state,
            webViewStates: {
              ...state.webViewStates,
              [toolId]: {
                ...currentState,
                ...stateUpdate,
                lastAccessed: Date.now()
              }
            }
          };
        });
      },

      getWebViewState: (toolId: string) => {
        const state = get();
        return state.webViewStates[toolId] || createDefaultWebViewState(toolId);
      },

      clearWebViewState: (toolId: string) => {
        set((state) => {
          const newWebViewStates = { ...state.webViewStates };
          delete newWebViewStates[toolId];
          
          return {
            ...state,
            webViewStates: newWebViewStates
          };
        });
      },

      getAllTools: () => tools,

      getActiveTool: () => {
        const state = get();
        if (!state.activeTool) return null;
        return tools.find(tool => tool.id === state.activeTool) || null;
      }
    }),
    {
      name: 'webview-storage',
      partialize: (state) => ({
        activeTool: state.activeTool,
        webViewStates: state.webViewStates
      })
    }
  )
);