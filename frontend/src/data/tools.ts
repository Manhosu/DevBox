export interface Tool {
  id: string;
  name: string;
  url: string;
  icon: string;
  description: string;
  category: string;
}

export const tools: Tool[] = [
  {
    id: 'vercel',
    name: 'Vercel',
    url: 'https://vercel.com',
    icon: 'https://assets.vercel.com/image/upload/front/favicon/vercel/favicon.ico',
    description: 'Plataforma de deploy e hospedagem',
    category: 'Deploy'
  },
  {
    id: 'replit',
    name: 'Replit',
    url: 'https://replit.com',
    icon: 'https://replit.com/public/images/favicon.ico',
    description: 'IDE online colaborativo',
    category: 'Desenvolvimento'
  },
  {
    id: 'claude',
    name: 'Claude',
    url: 'https://claude.ai',
    icon: 'https://claude.ai/favicon.ico',
    description: 'Assistente de IA da Anthropic',
    category: 'IA'
  },
  {
    id: 'supabase',
    name: 'Supabase',
    url: 'https://supabase.com',
    icon: 'https://supabase.com/favicon.ico',
    description: 'Backend como serviço',
    category: 'Backend'
  },
  {
    id: 'railway',
    name: 'Railway',
    url: 'https://railway.app',
    icon: 'https://railway.app/favicon.ico',
    description: 'Plataforma de deploy de aplicações',
    category: 'Deploy'
  },
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com',
    icon: 'https://github.com/favicon.ico',
    description: 'Plataforma de versionamento de código',
    category: 'Versionamento'
  },
  {
    id: 'figma',
    name: 'Figma',
    url: 'https://figma.com',
    icon: 'https://static.figma.com/app/icon/1/favicon.ico',
    description: 'Ferramenta de design colaborativo',
    category: 'Design'
  },
  {
    id: 'canva',
    name: 'Canva',
    url: 'https://canva.com',
    icon: 'https://static.canva.com/web/images/favicon.ico',
    description: 'Editor gráfico online',
    category: 'Design'
  },
  {
    id: 'nuvemshop',
    name: 'Nuvemshop',
    url: 'https://www.nuvemshop.com.br',
    icon: 'https://www.nuvemshop.com.br/favicon.ico',
    description: 'Plataforma de e-commerce brasileira',
    category: 'E-commerce'
  },
  {
    id: 'shopify',
    name: 'Shopify',
    url: 'https://shopify.com',
    icon: 'https://cdn.shopify.com/favicon.ico',
    description: 'Plataforma global de e-commerce',
    category: 'E-commerce'
  }
];

export const getToolById = (id: string): Tool | undefined => {
  return tools.find(tool => tool.id === id);
};

export const getToolsByCategory = (category: string): Tool[] => {
  return tools.filter(tool => tool.category === category);
};