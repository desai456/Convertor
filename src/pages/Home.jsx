import React, { useState } from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import Hero from '../components/home/Hero';
import ToolsGrid from '../components/home/ToolsGrid';
import { TOOLS, CATEGORIES } from '../utils/constants';

const Home = () => {
  const [filter, setFilter] = useState(CATEGORIES[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = TOOLS.filter(tool => {
    const matchesCategory = filter === CATEGORIES[0] || tool.category === filter;
    const matchesSearch = tool.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const showCategories = filter === CATEGORIES[0] && !searchQuery;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 font-sans">
      <Header onSearch={setSearchQuery} searchQuery={searchQuery} />
      
      <main className="flex-grow">
        <Hero />
        
        <div id="tools-section" className="container mx-auto px-4 mb-24">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-16 z-40 py-4 transition-all">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm ${
                  filter === category 
                    ? 'bg-primary text-white shadow-primary/30 ring-2 ring-primary ring-offset-2 ring-offset-gray-50' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <ToolsGrid tools={filteredTools} showCategories={showCategories} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
