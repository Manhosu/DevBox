import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const tools = [
  {
    name: 'Replit',
    url: 'https://replit.com',
    category: 'Editor',
    description: 'Editor de código colaborativo',
    icon: '💻'
  },
  {
    name: 'GitHub',
    url: 'https://github.com',
    category: 'Repositório',
    description: 'Controle de versão',
    icon: '🐙'
  },
  {
    name: 'Figma',
    url: 'https://figma.com',
    category: 'Design',
    description: 'Design colaborativo',
    icon: '🎨'
  },
  {
    name: 'Vercel',
    url: 'https://vercel.com',
    category: 'Deploy',
    description: 'Deploy de aplicações',
    icon: '🚀'
  },
  {
    name: 'Supabase',
    url: 'https://supabase.com',
    category: 'Database',
    description: 'Backend como serviço',
    icon: '🗄️'
  },
  {
    name: 'Railway',
    url: 'https://railway.app',
    category: 'Deploy',
    description: 'Infraestrutura simplificada',
    icon: '🚂'
  },
  {
    name: 'Canva',
    url: 'https://canva.com',
    category: 'Design',
    description: 'Design gráfico online',
    icon: '🎭'
  },
  {
    name: 'Trae',
    url: 'https://trae.app',
    category: 'AI',
    description: 'Assistente de código AI',
    icon: '🤖'
  }
];

const templates = [
  {
    name: 'React App',
    description: 'Aplicação React moderna com Vite e TypeScript',
    replitUrl: 'https://replit.com/@templates/react-typescript',
    category: 'Frontend',
    tags: 'react,typescript,vite',
    imageUrl: '/templates/react.png'
  },
  {
    name: 'Node.js API',
    description: 'API REST com Express e TypeScript',
    replitUrl: 'https://replit.com/@templates/nodejs-express',
    category: 'Backend',
    tags: 'nodejs,express,api',
    imageUrl: '/templates/nodejs.png'
  },
  {
    name: 'Blog NextJS',
    description: 'Blog moderno com Next.js e Markdown',
    replitUrl: 'https://replit.com/@templates/nextjs-blog',
    category: 'Fullstack',
    tags: 'nextjs,blog,markdown',
    imageUrl: '/templates/nextjs.png'
  },
  {
    name: 'E-commerce',
    description: 'Loja online completa com Stripe',
    replitUrl: 'https://replit.com/@templates/ecommerce',
    category: 'Fullstack',
    tags: 'ecommerce,stripe,react',
    imageUrl: '/templates/ecommerce.png'
  },
  {
    name: 'Dashboard Admin',
    description: 'Painel administrativo com gráficos e tabelas',
    replitUrl: 'https://replit.com/@templates/admin-dashboard',
    category: 'Frontend',
    tags: 'dashboard,admin,charts',
    imageUrl: '/templates/dashboard.png'
  },
  {
    name: 'Landing Page',
    description: 'Landing page responsiva e moderna',
    replitUrl: 'https://replit.com/@templates/landing-page',
    category: 'Frontend',
    tags: 'landing,marketing,responsive',
    imageUrl: '/templates/landing.png'
  }
];

export async function seedDatabase() {
  try {
    console.log('🌱 Seeding database...');

    // Clear existing data
    await prisma.userTool.deleteMany();
    await prisma.project.deleteMany();
    await prisma.template.deleteMany();
    await prisma.tool.deleteMany();

    // Seed tools
    console.log('📊 Creating tools...');
    for (const tool of tools) {
      await prisma.tool.create({ data: tool });
    }

    // Seed templates
    console.log('📋 Creating templates...');
    for (const template of templates) {
      await prisma.template.create({ data: template });
    }

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run if called directly
if (require.main === module) {
  seedDatabase();
}