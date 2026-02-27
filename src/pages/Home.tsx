import React, { useState } from 'react';
import { PDF_TOOLS } from '../data/tools';
import { ToolCard } from '../components/tools/ToolCard';
import { Search, Filter, Sparkles, Shield, Zap, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Convert', 'Edit', 'Optimize', 'Security', 'Organize'];

  const filteredTools = PDF_TOOLS.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-50 via-transparent to-transparent opacity-70"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-zinc-900 tracking-tight mb-6">
              Every PDF tool you <span className="text-red-600">ever need</span>.
            </h1>
            <p className="text-xl text-zinc-600 max-w-3xl mx-auto mb-10 leading-relaxed">
              PDFMaster is your all-in-one suite for PDF manipulation. Merge, split, compress, convert, and secure your documents in seconds. 100% free and secure.
            </p>
          </motion.div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-zinc-400 group-focus-within:text-red-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search for a tool (e.g. Merge, Convert, Unlock)..."
              className="block w-full pl-12 pr-4 py-5 bg-white border border-zinc-200 rounded-2xl text-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                  : 'bg-white text-zinc-600 border border-zinc-200 hover:border-red-200 hover:text-red-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-20">
            <p className="text-zinc-500 text-lg">No tools found matching your search.</p>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="bg-zinc-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-red-600/10 rounded-2xl flex items-center justify-center mb-6 border border-red-600/20">
                <Shield className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Privacy First</h3>
              <p className="text-zinc-400">Your files are processed locally in your browser whenever possible. We never store your sensitive data.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-6 border border-blue-600/20">
                <Zap className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
              <p className="text-zinc-400">Optimized algorithms ensure your PDFs are processed in milliseconds, not minutes.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-emerald-600/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-600/20">
                <Globe className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Works Everywhere</h3>
              <p className="text-zinc-400">Access all 50+ tools from any device, anywhere in the world. No installation required.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="max-w-4xl mx-auto px-4 py-24">
        <div className="prose prose-zinc lg:prose-lg max-w-none">
          <h2 className="text-3xl font-bold text-zinc-900 mb-6">Why Choose PDFMaster?</h2>
          <p className="text-zinc-600 mb-4">
            In today's digital world, PDF is the standard for document sharing. However, editing and managing these files can often be frustrating and expensive. PDFMaster was built to solve this problem by providing a comprehensive, free, and secure platform for all your PDF needs.
          </p>
          <h3 className="text-xl font-bold text-zinc-900 mb-4">50+ Tools at Your Fingertips</h3>
          <p className="text-zinc-600 mb-4">
            Whether you need to merge multiple reports into one, split a large document for easier sharing, or compress a file to fit email size limits, we've got you covered. Our suite includes specialized tools for conversion (PDF to Word, JPG to PDF), security (Protect & Unlock), and organization (Reorder & Remove Pages).
          </p>
          <h3 className="text-xl font-bold text-zinc-900 mb-4">Unmatched Security and Privacy</h3>
          <p className="text-zinc-600 mb-4">
            We understand the importance of your data. Unlike other online PDF editors, PDFMaster prioritizes client-side processing. This means your files often never leave your computer, ensuring the highest level of privacy and security for your sensitive documents.
          </p>
        </div>
      </section>
    </div>
  );
};
