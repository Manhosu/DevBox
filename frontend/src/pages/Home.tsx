import { motion, useScroll, useTransform } from 'framer-motion';
import { Terminal, Code2, Zap, Layers, ArrowRight, Github, Globe, Cpu, Database, Rocket, Shield, Brain, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const features = [
  {
    icon: <Terminal className="w-10 h-10" />,
    title: "Terminal Integrado",
    description: "Terminal completo com suporte a múltiplas linguagens e ferramentas de desenvolvimento",
    color: "neon-green"
  },
  {
    icon: <Globe className="w-10 h-10" />,
    title: "WebViews Unificadas",
    description: "Acesse todas suas ferramentas favoritas em um ambiente unificado e otimizado",
    color: "neon-cyan"
  },
  {
    icon: <Rocket className="w-10 h-10" />,
    title: "Deploy Instantâneo",
    description: "Deploy automático com CI/CD integrado e monitoramento em tempo real",
    color: "neon-blue"
  },
  {
    icon: <Layers className="w-10 h-10" />,
    title: "Templates Avançados",
    description: "Biblioteca extensa de templates otimizados para diferentes stacks e frameworks",
    color: "neon-purple"
  },
  {
    icon: <Database className="w-10 h-10" />,
    title: "Banco de Dados",
    description: "Integração nativa com bancos de dados e ORMs populares",
    color: "neon-pink"
  },
  {
    icon: <Shield className="w-10 h-10" />,
    title: "Segurança Avançada",
    description: "Autenticação robusta, criptografia e controle de acesso granular",
    color: "neon-orange"
  }
];

const tools = [
  { name: "Replit", color: "#F26207", icon: "🔧" },
  { name: "GitHub", color: "#24292e", icon: "🐙" },
  { name: "Figma", color: "#A259FF", icon: "🎨" },
  { name: "Vercel", color: "#000000", icon: "▲" },
  { name: "Supabase", color: "#3ECF8E", icon: "⚡" },
  { name: "Railway", color: "#8B5CF6", icon: "🚂" },
  { name: "Docker", color: "#2496ED", icon: "🐳" },
  { name: "VS Code", color: "#007ACC", icon: "💻" }
];

const matrixChars = "01";
const MatrixRain = () => {
  const [drops, setDrops] = useState<number[]>([]);
  
  useEffect(() => {
    // Reduzir número de colunas para melhor performance
    const columns = Math.min(Math.floor(window.innerWidth / 40), 30);
    setDrops(Array(columns).fill(1));
    
    const handleResize = () => {
      const newColumns = Math.min(Math.floor(window.innerWidth / 40), 30);
      setDrops(Array(newColumns).fill(1));
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  return (
    <div className="fixed inset-0 pointer-events-none z-0 opacity-5">
      {drops.map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-neon-green font-mono text-xs"
          style={{ left: i * 40 }}
          animate={{
            y: [0, window.innerHeight + 100],
            opacity: [0, 0.8, 0]
          }}
          transition={{
            duration: Math.random() * 2 + 3,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "linear"
          }}
        >
          {matrixChars[Math.floor(Math.random() * matrixChars.length)]}
        </motion.div>
      ))}
    </div>
  );
};

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, 100]);
  const y2 = useTransform(scrollY, [0, 300], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="min-h-screen bg-dark-950 relative overflow-hidden">
      <MatrixRain />
      
      {/* Background Effects */}
      <div className="fixed inset-0 bg-gradient-cyber opacity-30 pointer-events-none" />
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-2xl border-b border-neon-green/20 bg-dark-950/80">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-neon-green to-neon-cyan rounded-xl flex items-center justify-center shadow-neon-green animate-glow-pulse">
                <Code2 className="w-6 h-6 text-dark-900" />
              </div>
              <span className="text-2xl font-display font-bold text-shadow-neon text-neon-green">
                DevBox
              </span>
            </motion.div>

            <motion.div 
              className="flex items-center space-x-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Link 
                to="/login" 
                className="text-gray-300 hover:text-neon-cyan transition-all duration-300 font-mono text-shadow-glow hover:scale-105"
              >
                Login
              </Link>
              <Link to="/register" className="btn-primary group">
                <span className="relative z-10">Começar Agora</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 min-h-screen flex items-center">
        <div className="absolute top-20 right-10 w-64 h-64 bg-neon-green/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-neon-purple/5 rounded-full blur-3xl animate-pulse" />
        
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{ y: y1, opacity }}
          >
            <motion.div
              className="mb-8"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black mb-6 leading-none">
                <motion.span 
                  className="block text-shadow-neon text-white"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  DEV
                </motion.span>
                <motion.span 
                  className="block bg-gradient-to-r from-neon-green via-neon-cyan to-neon-blue bg-clip-text text-transparent animate-glow-pulse text-shadow-neon"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  BOX
                </motion.span>
              </h1>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-neon-green/20 to-neon-cyan/20 blur-xl" />
              <p className="text-xl md:text-3xl lg:text-4xl text-gray-300 mb-12 max-w-5xl mx-auto font-mono leading-relaxed relative z-10">
                <motion.span
                  className="inline-block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 }}
                >
                  O futuro do desenvolvimento
                </motion.span>
                <br />
                <motion.span
                  className="inline-block text-neon-cyan text-shadow-glow"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                >
                  em suas mãos
                </motion.span>
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <Link to="/register" className="btn-primary text-xl px-12 py-6 group">
              <span className="relative z-10">Iniciar Jornada</span>
              <Rocket className="w-6 h-6 ml-3 group-hover:translate-y-[-2px] transition-transform" />
            </Link>
            <Link to="/demo" className="btn-secondary text-xl px-12 py-6 group">
              <span className="relative z-10">Explorar Demo</span>
              <Sparkles className="w-6 h-6 ml-3 group-hover:rotate-12 transition-transform" />
            </Link>
          </motion.div>

          {/* Floating Tools Grid */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 max-w-6xl mx-auto"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.6 }}
            style={{ y: y2 }}
          >
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                className="group relative"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.4,
                  delay: 1.8 + index * 0.05
                }}
              >
                <div className="bg-dark-850/60 backdrop-blur-xl border border-dark-650 rounded-2xl p-6 text-center transition-all duration-200 hover:border-neon-green/30 hover:scale-105">
                  <div className="text-3xl mb-2 transition-transform duration-200">
                    {tool.icon}
                  </div>
                  <div className="text-sm font-mono text-gray-300 group-hover:text-white transition-colors duration-200">
                    {tool.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950" />
        <div className="container mx-auto relative z-10">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-block mb-6"
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-black mb-6">
                <span className="text-white text-shadow-neon">RECURSOS</span>
                <br />
                <span className="bg-gradient-to-r from-neon-purple via-neon-pink to-neon-orange bg-clip-text text-transparent animate-glow-pulse">
                  ÉPICOS
                </span>
              </h2>
            </motion.div>
            <motion.p 
              className="text-2xl md:text-3xl text-gray-300 max-w-4xl mx-auto font-mono leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Ferramentas de <span className="text-neon-cyan text-shadow-glow">última geração</span> para 
              desenvolvedores que não aceitam limitações
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="group relative"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1
                }}
                viewport={{ once: true }}
              >
                {/* Glow Effect */}
                <div 
                  className="absolute inset-0 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                  style={{ backgroundColor: feature.color }}
                />
                
                {/* Card */}
                <div className="relative bg-dark-850/40 backdrop-blur-2xl border border-dark-650 rounded-3xl p-8 text-center transition-all duration-500 group-hover:border-opacity-50 group-hover:bg-dark-800/60"
                     style={{ borderColor: feature.color + '30' }}>
                  
                  {/* Icon Container */}
                  <div 
                    className="relative w-20 h-20 mx-auto mb-8 rounded-2xl flex items-center justify-center text-3xl transition-all duration-300 group-hover:scale-105"
                    style={{ 
                      backgroundColor: feature.color + '15',
                      boxShadow: `0 0 20px ${feature.color}20`
                    }}
                  >
                    <span style={{ color: feature.color }} className="relative z-10">
                      {feature.icon}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-2xl font-display font-bold mb-4 text-white group-hover:text-shadow-glow transition-all duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed font-mono text-lg group-hover:text-gray-300 transition-colors duration-300">
                    {feature.description}
                  </p>
                  
                  {/* Hover Indicator */}
                  <motion.div
                    className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-12 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ backgroundColor: feature.color }}
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/10 via-neon-pink/10 to-neon-orange/10" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-green/3 rounded-full blur-3xl" />
        <motion.div 
          className="absolute bottom-0 right-1/4 w-80 h-80 bg-neon-cyan/5 rounded-full blur-3xl"
          animate={{ 
            x: [0, -80, 0],
            y: [0, 30, 0],
            scale: [1.2, 1, 1.2]
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 2 }}
        />
        
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="mb-12"
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-6xl md:text-8xl lg:text-9xl font-display font-black mb-8 leading-none">
                <motion.span 
                  className="block text-white text-shadow-neon"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  READY
                </motion.span>
                <motion.span 
                  className="block bg-gradient-to-r from-neon-green via-neon-cyan to-neon-blue bg-clip-text text-transparent animate-glow-pulse"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  TO CODE?
                </motion.span>
              </h2>
            </motion.div>
            
            <motion.p 
              className="text-2xl md:text-4xl text-gray-300 mb-16 max-w-5xl mx-auto font-mono leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              Junte-se a <span className="text-neon-cyan text-shadow-glow font-bold">10.000+</span> desenvolvedores 
              que já <span className="text-neon-green text-shadow-glow font-bold">revolucionaram</span> seu workflow
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-8 justify-center items-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              viewport={{ once: true }}
            >
              <Link to="/register" className="btn-primary text-2xl px-16 py-8 group">
                <span className="font-display font-bold">COMEÇAR AGORA</span>
                <Rocket className="w-8 h-8 ml-4 group-hover:translate-y-[-2px] transition-transform duration-200" />
              </Link>
              
              <motion.div
                className="flex items-center space-x-4 text-gray-400 font-mono"
                whileHover={{ scale: 1.05 }}
              >
                <Shield className="w-6 h-6 text-neon-green" />
                <span className="text-lg">100% Gratuito • Sem Cartão</span>
              </motion.div>
            </motion.div>
            
            {/* Stats */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              viewport={{ once: true }}
            >
              {[
                { number: "10K+", label: "Desenvolvedores Ativos", color: "#00ff88" },
                { number: "50K+", label: "Projetos Criados", color: "#00d4ff" },
                { number: "99.9%", label: "Uptime Garantido", color: "#ff0080" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div 
                    className="text-4xl md:text-5xl font-display font-black mb-2 group-hover:text-shadow-glow transition-all duration-300"
                    style={{ color: stat.color }}
                  >
                    {stat.number}
                  </div>
                  <div className="text-gray-400 font-mono text-lg group-hover:text-gray-300 transition-colors">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-20 px-6 border-t border-neon-green/20 bg-dark-950">
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-900/50 to-transparent" />
        <div className="container mx-auto relative z-10">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center space-x-4 mb-6">
              <motion.div 
                className="w-16 h-16 bg-gradient-to-r from-neon-green to-neon-cyan rounded-2xl flex items-center justify-center shadow-neon-green"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <Code2 className="w-8 h-8 text-dark-900" />
              </motion.div>
              <span className="text-4xl font-display font-black text-neon-green text-shadow-neon">
                DevBox
              </span>
            </div>
            <p className="text-xl text-gray-400 font-mono max-w-2xl mx-auto">
              Transformando a experiência de desenvolvimento, um código por vez.
            </p>
          </motion.div>
          
          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="text-center md:text-left">
              <h4 className="text-lg font-display font-bold text-white mb-4">Produto</h4>
              <ul className="space-y-2 text-gray-400 font-mono">
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Editor</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">WebViews</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Deploy</a></li>
              </ul>
            </div>
            
            <div className="text-center md:text-left">
              <h4 className="text-lg font-display font-bold text-white mb-4">Recursos</h4>
              <ul className="space-y-2 text-gray-400 font-mono">
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Documentação</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">API</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Tutoriais</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Blog</a></li>
              </ul>
            </div>
            
            <div className="text-center md:text-left">
              <h4 className="text-lg font-display font-bold text-white mb-4">Suporte</h4>
              <ul className="space-y-2 text-gray-400 font-mono">
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Comunidade</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Contato</a></li>
              </ul>
            </div>
            
            <div className="text-center md:text-left">
              <h4 className="text-lg font-display font-bold text-white mb-4">Social</h4>
              <div className="flex justify-center md:justify-start space-x-4">
                {[
                  { icon: "🐙", name: "GitHub" },
                  { icon: "🐦", name: "Twitter" },
                  { icon: "💼", name: "LinkedIn" },
                  { icon: "💬", name: "Discord" }
                ].map((social, index) => (
                  <motion.a
                    key={social.name}
                    href="#"
                    className="w-12 h-12 bg-dark-800 border border-dark-600 rounded-xl flex items-center justify-center text-xl hover:border-neon-cyan hover:text-neon-cyan transition-all duration-300 hover:shadow-neon-cyan/20 hover:shadow-lg"
                    whileHover={{ scale: 1.1, y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
          
          <motion.div
            className="border-t border-dark-700 pt-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-500 font-mono text-sm">
                © 2024 DevBox. Todos os direitos reservados. Feito com ❤️ para desenvolvedores.
              </div>
              <div className="flex space-x-6 text-sm text-gray-500 font-mono">
                <a href="#" className="hover:text-neon-cyan transition-colors">Privacidade</a>
                <a href="#" className="hover:text-neon-cyan transition-colors">Termos</a>
                <a href="#" className="hover:text-neon-cyan transition-colors">Cookies</a>
              </div>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}