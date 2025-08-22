import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useWebViewStore } from '../stores/webviewStore';
import { ToolsSidebar } from './ToolsSidebar';
import { WebView } from './WebView';

export const ToolsView: React.FC = () => {
  const { getActiveTool, getAllTools } = useWebViewStore();
  const activeTool = getActiveTool();
  const tools = getAllTools();

  return (
    <div className="flex h-full bg-gray-900">
      {/* Tools Sidebar */}
      <ToolsSidebar className="w-80 flex-shrink-0" />

      {/* Main Content Area */}
      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          {activeTool ? (
            <WebView
              key={activeTool.id}
              tool={activeTool}
              isActive={true}
            />
          ) : (
            <div className="h-full flex items-center justify-center bg-gray-900">
              <div className="text-center max-w-md">
                <div className="text-6xl mb-6">🛠️</div>
                <h2 className="text-2xl font-bold text-white mb-4">
                  Selecione uma Ferramenta
                </h2>
                <p className="text-gray-400 mb-6">
                  Escolha uma das {tools.length} ferramentas disponíveis na barra lateral para começar a trabalhar.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
                  <div className="bg-gray-800 p-3 rounded-lg">
                    <div className="font-medium text-blue-400 mb-1">Desenvolvimento</div>
                    <div>Vercel, Replit, GitHub</div>
                  </div>
                  <div className="bg-gray-800 p-3 rounded-lg">
                    <div className="font-medium text-green-400 mb-1">Design</div>
                    <div>Figma, Canva</div>
                  </div>
                  <div className="bg-gray-800 p-3 rounded-lg">
                    <div className="font-medium text-purple-400 mb-1">Backend</div>
                    <div>Supabase, Railway</div>
                  </div>
                  <div className="bg-gray-800 p-3 rounded-lg">
                    <div className="font-medium text-orange-400 mb-1">E-commerce</div>
                    <div>Shopify, Nuvemshop</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};