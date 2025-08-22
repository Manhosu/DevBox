import { motion } from 'framer-motion';
import { 
  Code2, 
  Globe, 
  Layers, 
  LogOut, 
  Settings, 
  User,
  Terminal,
  Star
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { useNavigate } from 'react-router-dom';

interface SidebarProps {
  activeTab: 'tools' | 'templates' | 'editor';
  setActiveTab: (tab: 'tools' | 'templates' | 'editor') => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  const menuItems = [
    { 
      id: 'tools' as const, 
      label: 'Ferramentas', 
      icon: <Globe className="w-5 h-5" />,
      description: 'WebViews das suas ferramentas'
    },
    { 
      id: 'templates' as const, 
      label: 'Templates', 
      icon: <Layers className="w-5 h-5" />,
      description: 'Projetos prontos para usar'
    },
    { 
      id: 'editor' as const, 
      label: 'Editor', 
      icon: <Code2 className="w-5 h-5" />,
      description: 'Editor Replit integrado'
    }
  ];

  return (
    <motion.div 
      className="sidebar"
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Logo */}
      <div className="flex items-center space-x-3 mb-8 pb-6 border-b border-dark-600">
        <div className="w-8 h-8 bg-accent-500 rounded-lg flex items-center justify-center glow">
          <Code2 className="w-5 h-5 text-dark-900" />
        </div>
        <span className="text-xl font-mono font-bold text-shadow">DevBox</span>
      </div>

      {/* User Info */}
      <div className="mb-8 p-4 bg-dark-700 rounded-xl border border-dark-600">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent-500 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-dark-900" />
          </div>
          <div>
            <p className="font-medium">{user?.name}</p>
            <p className="text-sm text-gray-400">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 mb-8">
        {menuItems.map((item) => (
          <motion.button
            key={item.id}
            className={`w-full text-left p-4 rounded-xl transition-all duration-300 group ${
              activeTab === item.id 
                ? 'bg-accent-500 text-dark-900' 
                : 'text-gray-300 hover:bg-dark-700 hover:text-accent-500'
            }`}
            onClick={() => setActiveTab(item.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center space-x-3">
              <div className={`${activeTab === item.id ? 'text-dark-900' : 'text-gray-400 group-hover:text-accent-500'}`}>
                {item.icon}
              </div>
              <div>
                <p className="font-medium">{item.label}</p>
                <p className={`text-xs ${activeTab === item.id ? 'text-dark-700' : 'text-gray-500'}`}>
                  {item.description}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </nav>

      {/* Quick Stats */}
      <div className="space-y-3 mb-8">
        <div className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
          <div className="flex items-center space-x-2">
            <Star className="w-4 h-4 text-accent-500" />
            <span className="text-sm">Favoritos</span>
          </div>
          <span className="text-sm font-medium">8</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-terminal-blue" />
            <span className="text-sm">Projetos</span>
          </div>
          <span className="text-sm font-medium">12</span>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="mt-auto space-y-2">
        <button className="w-full flex items-center space-x-3 p-3 rounded-xl text-gray-300 hover:bg-dark-700 hover:text-accent-500 transition-all duration-300">
          <Settings className="w-5 h-5" />
          <span>Configurações</span>
        </button>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 p-3 rounded-xl text-gray-300 hover:bg-red-500/10 hover:text-red-400 transition-all duration-300"
        >
          <LogOut className="w-5 h-5" />
          <span>Sair</span>
        </button>
      </div>

      {/* Terminal Status */}
      <div className="mt-4 p-3 bg-dark-700 rounded-lg font-mono text-xs">
        <div className="flex items-center space-x-2 text-accent-500 mb-1">
          <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
          <span>DevBox Online</span>
        </div>
        <div className="text-gray-500">
          $ ready for development
        </div>
      </div>
    </motion.div>
  );
}