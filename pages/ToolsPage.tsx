
import React, { useState, useMemo } from 'react';
import { useAppData } from '../contexts/AppContext';
import { TOOL_CATEGORIES } from '../constants';
import ToolCard from '../components/ToolCard';

const ToolsPage: React.FC = () => {
  const { tools } = useAppData();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredTools = useMemo(() => {
    if (activeCategory === 'All') {
      return tools;
    }
    return tools.filter(tool => tool.category === activeCategory);
  }, [tools, activeCategory]);

  return (
    <div className="animate-fade-in-up">
      <h1 className="text-4xl font-extrabold text-center mb-4">Our Tools</h1>
      <p className="text-lg text-brand-gray text-center max-w-2xl mx-auto mb-12">
        Browse our collection of free web utilities designed to boost your productivity and streamline your workflow.
      </p>

      <div className="flex justify-center flex-wrap gap-2 mb-12">
        {TOOL_CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
              activeCategory === category
                ? 'bg-brand-accent text-white'
                : 'bg-brand-secondary text-brand-light hover:bg-brand-accent/80'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTools.map(tool => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
       {filteredTools.length === 0 && (
        <p className="text-center text-brand-gray col-span-full">No tools found in this category.</p>
      )}
    </div>
  );
};

export default ToolsPage;
