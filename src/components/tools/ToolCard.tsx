import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PDFTool } from '../../data/tools';
import { ChevronRight } from 'lucide-react';

interface ToolCardProps {
  tool: PDFTool;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const Icon = tool.icon;
  
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative bg-white p-6 rounded-2xl border border-zinc-200 hover:border-red-200 hover:shadow-xl hover:shadow-red-500/5 transition-all duration-300"
    >
      <Link to={`/tool/${tool.id}`} className="block">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-zinc-50 rounded-xl group-hover:bg-red-50 transition-colors">
            <Icon className="w-6 h-6 text-zinc-600 group-hover:text-red-600 transition-colors" />
          </div>
          <ChevronRight className="w-5 h-5 text-zinc-300 group-hover:text-red-400 transition-colors" />
        </div>
        
        <h3 className="text-lg font-semibold text-zinc-900 mb-2 group-hover:text-red-600 transition-colors">
          {tool.name}
        </h3>
        <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed">
          {tool.description}
        </p>
        
        <div className="mt-4 flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-wider font-bold text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded">
            {tool.category}
          </span>
        </div>
      </Link>
    </motion.div>
  );
};
