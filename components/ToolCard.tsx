
import React from 'react';
import type { Tool } from '../types';

interface ToolCardProps {
  tool: Tool;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  return (
    <div className="bg-brand-secondary rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
      <img className="w-full h-48 object-cover" src={tool.imageUrl} alt={tool.name} />
      <div className="p-6">
        <span className="inline-block bg-brand-accent/20 text-brand-accent text-xs font-semibold px-2 py-1 rounded-full mb-2">{tool.category}</span>
        <h3 className="font-bold text-xl mb-2 text-white group-hover:text-brand-accent transition-colors duration-300">{tool.name}</h3>
        <p className="text-brand-gray text-base">{tool.description}</p>
        <a href={tool.link} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-brand-accent font-semibold hover:underline">
          Use Tool &rarr;
        </a>
      </div>
    </div>
  );
};

export default ToolCard;
