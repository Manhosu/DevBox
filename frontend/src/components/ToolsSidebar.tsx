import React from 'react';
import { motion } from 'framer-motion';
import { useWebViewStore } from '../stores/webviewStore';
import { Tool } from '../data/tools';

interface ToolsSidebarProps {
  className?: string;
}

export const ToolsSidebar: React.FC<ToolsSidebarProps> = ({ className = '' }) => {
  const { getAllTools, activeTool, setActiveTool } = useWebViewStore();
  const tools = getAllTools();

  const handleToolClick = (toolId: string) => {
    setActiveTool(toolId);
  };

  return (
    <div className={`bg-gray-800 border-r border-gray-700 ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-lg font-semibold text-white mb-1">Ferramentas</h2>
        <p className="text-sm text-gray-400">Clique para abrir em webview</p>
      </div>

      {/* Tools List */}
      <div className="p-2 space-y-1">
        {tools.map((tool) => (
          <motion.button
            key={tool.id}
            onClick={() => handleToolClick(tool.id)}
            className={`w-full p-3 rounded-lg transition-all duration-200 group ${
              activeTool === tool.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            title={tool.description}
          >
            <div className="flex items-center space-x-3">
              {/* Tool Icon */}
              <div className="flex-shrink-0">
                <img
                  src={tool.icon}
                  alt={tool.name}
                  className="w-8 h-8 rounded-md"
                  onError={(e) => {
                    // Fallback para ícone padrão se a imagem não carregar
                    e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iNCIgZmlsbD0iIzM3NDE1MSIvPgo8cGF0aCBkPSJNMTYgOEMxMi42ODYzIDggMTAgMTAuNjg2MyAxMCAxNEMxMCAxNy4zMTM3IDEyLjY4NjMgMjAgMTYgMjBDMTkuMzEzNyAyMCAyMiAxNy4zMTM3IDIyIDE0QzIyIDEwLjY4NjMgMTkuMzEzNyA4IDE2IDhaIiBmaWxsPSIjNkI3Mjg4Ii8+CjxwYXRoIGQ9Ik0xNiAyMkMxMy43OTA5IDIyIDEyIDIzLjc5MDkgMTIgMjZIMjBDMjAgMjMuNzkwOSAxOC4yMDkxIDIyIDE2IDIyWiIgZmlsbD0iIzZCNzI4OCIvPgo8L3N2Zz4K';
                  }}
                />
              </div>

              {/* Tool Info */}
              <div className="flex-1 text-left min-w-0">
                <p className="font-medium truncate">{tool.name}</p>
                <p className={`text-xs truncate ${
                  activeTool === tool.id ? 'text-blue-100' : 'text-gray-500 group-hover:text-gray-400'
                }`}>
                  {tool.category}
                </p>
              </div>

              {/* Active Indicator */}
              {activeTool === tool.id && (
                <div className="flex-shrink-0">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                </div>
              )}
            </div>
          </motion.button>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700 mt-auto">
        <div className="text-xs text-gray-500 text-center">
          {tools.length} ferramentas disponíveis
        </div>
      </div>
    </div>
  );
};