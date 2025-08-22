import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useWebViewStore } from '../stores/webviewStore';
import { Tool } from '../data/tools';

interface WebViewProps {
  tool: Tool;
  isActive: boolean;
}

export const WebView: React.FC<WebViewProps> = ({ tool, isActive }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const { updateWebViewState, getWebViewState } = useWebViewStore();

  const webViewState = getWebViewState(tool.id);

  useEffect(() => {
    if (isActive && iframeRef.current) {
      setIsLoading(true);
      setHasError(false);
    }
  }, [isActive, tool.url]);

  const handleLoad = () => {
    setIsLoading(false);
    updateWebViewState(tool.id, {
      isLoaded: true,
      url: tool.url
    });
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);
    if (iframeRef.current) {
      iframeRef.current.src = tool.url;
    }
  };

  if (!isActive) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-full w-full relative bg-gray-900"
    >
      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-gray-900 flex items-center justify-center z-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-300">Carregando {tool.name}...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {hasError && (
        <div className="absolute inset-0 bg-gray-900 flex items-center justify-center z-10">
          <div className="text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h3 className="text-xl font-semibold text-white mb-2">
              Erro ao carregar {tool.name}
            </h3>
            <p className="text-gray-400 mb-4">
              Não foi possível carregar a ferramenta. Isso pode acontecer devido a restrições de segurança.
            </p>
            <div className="space-y-2">
              <button
                onClick={handleRetry}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg mr-2"
              >
                Tentar Novamente
              </button>
              <button
                onClick={() => window.open(tool.url, '_blank')}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
              >
                Abrir em Nova Aba
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WebView Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img 
            src={tool.icon} 
            alt={tool.name}
            className="w-5 h-5"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <span className="text-white font-medium">{tool.name}</span>
          <span className="text-gray-400 text-sm">•</span>
          <span className="text-gray-400 text-sm">{tool.description}</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => window.open(tool.url, '_blank')}
            className="text-gray-400 hover:text-white p-1 rounded"
            title="Abrir em nova aba"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </button>
        </div>
      </div>

      {/* Iframe */}
      <iframe
        ref={iframeRef}
        src={tool.url}
        className="w-full h-full border-0"
        onLoad={handleLoad}
        onError={handleError}
        sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox allow-presentation"
        allow="camera; microphone; geolocation; encrypted-media; fullscreen"
        style={{ height: 'calc(100% - 48px)' }}
      />
    </motion.div>
  );
};