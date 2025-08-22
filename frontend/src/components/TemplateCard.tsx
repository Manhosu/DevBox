import { motion } from 'framer-motion';
import { ExternalLink, Star, Play, Code2 } from 'lucide-react';

interface Template {
  id: string;
  name: string;
  description: string;
  replitUrl: string;
  category: string;
  tags: string;
  imageUrl?: string;
}

interface TemplateCardProps {
  template: Template;
  index: number;
}

export default function TemplateCard({ template, index }: TemplateCardProps) {
  const openInReplit = () => {
    window.open(template.replitUrl, '_blank');
  };

  const createProject = () => {
    // Aqui seria criado um novo projeto baseado no template
    console.log('Creating project from template:', template.name);
  };

  const tags = template.tags.split(',').map(tag => tag.trim());

  return (
    <motion.div
      className="card group cursor-pointer overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.03 }}
    >
      {/* Template Image/Icon */}
      <div className="relative h-40 bg-gradient-to-br from-accent-500/20 to-terminal-blue/20 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
        {template.imageUrl ? (
          <img 
            src={template.imageUrl} 
            alt={template.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <Code2 className="w-16 h-16 text-accent-500 opacity-60" />
        )}
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex space-x-2">
            <button
              onClick={createProject}
              className="bg-accent-500 text-dark-900 px-4 py-2 rounded-lg font-medium flex items-center space-x-2 hover:bg-accent-400 transition-colors"
            >
              <Play className="w-4 h-4" />
              <span>Usar</span>
            </button>
            <button
              onClick={openInReplit}
              className="bg-dark-800 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 hover:bg-dark-700 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Ver</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg">{template.name}</h3>
          <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:text-accent-500">
            <Star className="w-4 h-4" />
          </button>
        </div>

        <p className="text-gray-400 text-sm line-clamp-2">{template.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span 
              key={tag}
              className="px-2 py-1 bg-dark-700 rounded text-xs text-accent-500 border border-dark-600"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Category Badge */}
        <div className="flex items-center justify-between pt-2 border-t border-dark-600">
          <span className="px-3 py-1 bg-gradient-to-r from-accent-500/20 to-terminal-blue/20 rounded-full text-xs font-medium">
            {template.category}
          </span>
          <div className="flex items-center space-x-1 text-xs text-gray-500">
            <span>Template</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}