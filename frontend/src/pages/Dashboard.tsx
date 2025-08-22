import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Globe, 
  Plus, 
  Star, 
  ExternalLink, 
  X, 
  Maximize2,
  Minimize2,
  Grid3X3,
  Search
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { useToolsStore } from '../stores/toolsStore';
import Sidebar from '../components/Sidebar';
import WebViewModal from '../components/WebViewModal';
import TemplateCard from '../components/TemplateCard';
import { ToolsView } from '../components/ToolsView';

const defaultTools = [
  {
    id: '1',
    name: 'Replit',
    url: 'https://replit.com',
    category: 'Editor',
    description: 'Editor de código colaborativo',
    icon: '💻'
  },
  {
    id: '2',
    name: 'GitHub',
    url: 'https://github.com',
    category: 'Repositório',
    description: 'Controle de versão',
    icon: '🐙'
  },
  {
    id: '3',
    name: 'Figma',
    url: 'https://figma.com',
    category: 'Design',
    description: 'Design colaborativo',
    icon: '🎨'
  },
  {
    id: '4',
    name: 'Vercel',
    url: 'https://vercel.com',
    category: 'Deploy',
    description: 'Deploy de aplicações',
    icon: '🚀'
  },
  {
    id: '5',
    name: 'Supabase',
    url: 'https://supabase.com',
    category: 'Database',
    description: 'Backend como serviço',
    icon: '🗄️'
  },
  {
    id: '6',
    name: 'Railway',
    url: 'https://railway.app',
    category: 'Deploy',
    description: 'Infraestrutura simplificada',
    icon: '🚂'
  },
  {
    id: '7',
    name: 'Canva',
    url: 'https://canva.com',
    category: 'Design',
    description: 'Design gráfico online',
    icon: '🎭'
  },
  {
    id: '8',
    name: 'Trae',
    url: 'https://trae.app',
    category: 'AI',
    description: 'Assistente de código AI',
    icon: '🤖'
  }
];

const templates = [
  {
    id: '1',
    name: 'React App',
    description: 'Aplicação React moderna com Vite e TypeScript',
    replitUrl: 'https://replit.com/@templates/react-typescript',
    category: 'Frontend',
    tags: 'react,typescript,vite',
    imageUrl: '/templates/react.png'
  },
  {
    id: '2',
    name: 'Node.js API',
    description: 'API REST com Express e TypeScript',
    replitUrl: 'https://replit.com/@templates/nodejs-express',
    category: 'Backend',
    tags: 'nodejs,express,api',
    imageUrl: '/templates/nodejs.png'
  },
  {
    id: '3',
    name: 'Blog NextJS',
    description: 'Blog moderno com Next.js e Markdown',
    replitUrl: 'https://replit.com/@templates/nextjs-blog',
    category: 'Fullstack',
    tags: 'nextjs,blog,markdown',
    imageUrl: '/templates/nextjs.png'
  },
  {
    id: '4',
    name: 'E-commerce',
    description: 'Loja online completa com Stripe',
    replitUrl: 'https://replit.com/@templates/ecommerce',
    category: 'Fullstack',
    tags: 'ecommerce,stripe,react',
    imageUrl: '/templates/ecommerce.png'
  }
];

export default function Dashboard() {
  const [selectedTool, setSelectedTool] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'tools' | 'templates' | 'editor'>('tools');
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const user = useAuthStore(state => state.user);
  const { tools, favorites, fetchTools, fetchFavorites, toggleFavorite } = useToolsStore();

  useEffect(() => {
    // Usar tools padrão se não houver dados do backend
    if (tools.length === 0) {
      useToolsStore.setState({ tools: defaultTools });
    }
    
    // Cleanup function para prevenir vazamentos
    return () => {
      // Limpar qualquer timer ou listener se necessário
    };
  }, [tools.length]); // Otimizar dependência

  const filteredTools = defaultTools.filter(tool =>
    tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tool.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openTool = (tool: any) => {
    setSelectedTool(tool);
  };

  const closeTool = () => {
    setSelectedTool(null);
    setIsFullscreen(false);
  };

  return (
    <div className="min-h-screen gradient-bg flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content */}
      <div className="flex-1 ml-64 p-6">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold font-mono text-shadow">
                Olá, {user?.name || 'Desenvolvedor'} 👋
              </h1>
              <p className="text-gray-400">Bem-vindo ao seu painel de desenvolvimento</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar ferramentas..."
                  className="input pl-10 w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tools View */}
        {activeTab === 'tools' && (
          <div className="h-full">
            <ToolsView />
          </div>
        )}

        {/* Templates Grid */}
        {activeTab === 'templates' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-mono">Templates</h2>
              <div className="flex space-x-2">
                {['Todos', 'Frontend', 'Backend', 'Fullstack'].map((category) => (
                  <button 
                    key={category}
                    className="px-3 py-1 rounded-full text-sm border border-dark-600 hover:border-accent-500 transition-colors"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map((template, index) => (
                <TemplateCard 
                  key={template.id} 
                  template={template} 
                  index={index}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Editor */}
        {activeTab === 'editor' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="h-full"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold font-mono">Editor Replit</h2>
              <div className="flex space-x-2">
                <button className="btn-secondary">
                  <Plus className="w-4 h-4 mr-2" />
                  Novo Projeto
                </button>
                <button 
                  className="btn-primary"
                  onClick={() => setIsFullscreen(!isFullscreen)}
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className={`card p-0 ${isFullscreen ? 'fixed inset-4 z-50' : 'h-96'}`}>
              <iframe
                src="https://replit.com/@replit/HTML-CSS-JS?embed=true"
                className="w-full h-full rounded-xl"
                frameBorder="0"
                title="Replit Editor"
              />
            </div>
          </motion.div>
        )}
      </div>

      {/* WebView Modal */}
      <AnimatePresence>
        {selectedTool && (
          <WebViewModal 
            tool={selectedTool} 
            onClose={closeTool}
            isFullscreen={isFullscreen}
            setIsFullscreen={setIsFullscreen}
          />
        )}
      </AnimatePresence>
    </div>
  );
}