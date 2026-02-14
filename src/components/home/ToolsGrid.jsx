import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';

const categoryColors = {
  'Organize PDF': { bg: 'bg-red-50', text: 'text-red-500', groupHover: 'group-hover:text-red-600' },
  'Optimize PDF': { bg: 'bg-green-50', text: 'text-green-500', groupHover: 'group-hover:text-green-600' },
  'Convert to PDF': { bg: 'bg-orange-50', text: 'text-orange-500', groupHover: 'group-hover:text-orange-600' },
  'Convert from PDF': { bg: 'bg-blue-50', text: 'text-blue-500', groupHover: 'group-hover:text-blue-600' },
  'Edit PDF': { bg: 'bg-purple-50', text: 'text-purple-500', groupHover: 'group-hover:text-purple-600' },
  'PDF Security': { bg: 'bg-gray-50', text: 'text-gray-900', groupHover: 'group-hover:text-black' },
};

const ToolCard = ({ tool }) => {
  const Icon = tool.icon;
  const colors = categoryColors[tool.category] || { bg: 'bg-blue-50', text: 'text-blue-500', groupHover: 'group-hover:text-blue-600' };
  
  const CardContent = () => (
    <>
      <div className={`mb-6 w-16 h-16 rounded-2xl ${tool.comingSoon ? 'bg-gray-100' : colors.bg} flex items-center justify-center transition-transform group-hover:scale-110 duration-300 relative`}>
        <Icon className={`w-8 h-8 ${tool.comingSoon ? 'text-gray-400' : colors.text} ${!tool.comingSoon && colors.groupHover} transition-colors`} />
        {tool.comingSoon && (
          <div className="absolute -top-2 -right-2 bg-gray-900 text-white p-1.5 rounded-full shadow-lg border-2 border-white">
            <Lock className="w-3 h-3" />
          </div>
        )}
      </div>
      <h3 className={`text-xl font-bold mb-3 transition-colors ${tool.comingSoon ? 'text-gray-400' : 'text-gray-900 group-hover:text-primary'}`}>{tool.title}</h3>
      <p className="text-sm text-gray-500 mb-4 line-clamp-3 leading-relaxed">{tool.description || `Convert ${tool.from} files to ${tool.to}`}</p>
      
      <div className={`mt-auto flex items-center text-sm font-medium transition-colors ${tool.comingSoon ? 'text-gray-400' : 'text-gray-400 group-hover:text-primary'}`}>
        {tool.comingSoon ? (
          <span className="flex items-center"><Lock className="w-3 h-3 mr-1.5" /> Coming Soon</span>
        ) : (
          <>Try it now <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" /></>
        )}
      </div>
    </>
  );

  if (tool.comingSoon) {
    return (
      <div className="group relative flex flex-col p-8 bg-white border border-gray-100 rounded-2xl shadow-sm cursor-not-allowed opacity-75 grayscale-[0.5]">
        <CardContent />
      </div>
    );
  }

  return (
    <Link 
      to={`/tool/${tool.id}`}
      className="group relative flex flex-col p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <CardContent />
    </Link>
  );
};

const ToolsGrid = ({ tools, showCategories = false }) => {
  // Group tools by category
  const categories = [...new Set(tools.map(tool => tool.category))];
  
  if (!showCategories) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4 pb-24 max-w-7xl mx-auto">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    );
  }

  // Define the order of categories as requested or in constants
  const orderedCategories = [
    'Organize PDF', 
    'Optimize PDF', 
    'Convert to PDF', 
    'Convert from PDF', 
    'Edit PDF', 
    'PDF Security'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 pb-24 space-y-20">
      {orderedCategories.map(categoryName => {
        const categoryTools = tools.filter(t => t.category === categoryName);
        if (categoryTools.length === 0) return null;
        
        const colors = categoryColors[categoryName] || { text: 'text-gray-900' };

        return (
          <div key={categoryName}>
            <h2 className={`text-3xl font-bold mb-8 flex items-center ${colors.text}`}>
              {categoryName}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {categoryTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ToolsGrid;
