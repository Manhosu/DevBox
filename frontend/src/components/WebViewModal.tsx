import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { X, Maximize2, Minimize2, ExternalLink, RefreshCw } from 'lucide-react';

interface WebViewModalProps {
  tool: {
    id: string;
    name: string;
    url: string;
    category: string;
    description?: string;
    icon?: string;
  };
  onClose: () => void;
  isFullscreen: boolean;
  setIsFullscreen: (fullscreen: boolean) => void;
}

export default function WebViewModal({ tool, onClose, isFullscreen, setIsFullscreen }: WebViewModalProps) {
  useEffect(() => {
    // Cleanup function para remover iframe quando componente for desmontado
    return () => {
      const iframe = document.querySelector(`#iframe-${tool.id}`) as HTMLIFrameElement;
      if (iframe) {
        iframe.src = 'about:blank';
      }
    };
  }, [tool.id]);

  const handleRefresh = () => {
    const iframe = document.querySelector(`#iframe-${tool.id}`) as HTMLIFrameElement;
    if (iframe) {
      iframe.src = iframe.src;
    }
  };

  const openInNewTab = () => {
    window.open(tool.url, '_blank');
  };

  return (
    <motion.div
      className="modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className={`bg-dark-800 border border-dark-600 rounded-xl overflow-hidden ${
          isFullscreen 
            ? 'w-full h-full m-4' 
            : 'w-11/12 h-5/6 max-w-6xl'
        }`}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-dark-600 bg-dark-700">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">{tool.icon}</div>
            <div>
              <h3 className="font-semibold text-lg">{tool.name}</h3>
              <p className="text-sm text-gray-400">{tool.description}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={handleRefresh}
              className="p-2 hover:bg-dark-600 rounded-lg transition-colors"
              title="Atualizar"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={openInNewTab}
              className="p-2 hover:bg-dark-600 rounded-lg transition-colors"
              title="Abrir em nova aba"
            >
              <ExternalLink className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 hover:bg-dark-600 rounded-lg transition-colors"
              title={isFullscreen ? "Minimizar" : "Maximizar"}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-colors"
              title="Fechar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="relative h-full bg-white">
          <iframe
            id={`iframe-${tool.id}`}
            src={tool.url}
            className="w-full h-full"
            frameBorder="0"
            title={tool.name}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
          />
          
          {/* Loading Overlay */}
          <div className="absolute inset-0 bg-dark-800 flex items-center justify-center opacity-0 transition-opacity duration-300">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-accent-500 border-t-transparent mx-auto mb-4" />
              <p className="text-gray-400">Carregando {tool.name}...</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}