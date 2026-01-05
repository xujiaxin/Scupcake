
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Star } from 'lucide-react';
import { Cupcake } from '../types';
import { MOCK_CUPCAKES } from '../constants';

interface ProductListPageProps {
  onAddToCart: (cupcake: Cupcake) => void;
}

const categories = ['All', 'Fruit', 'Decadent', 'Classic', 'Tea'];

const ProductListPage: React.FC<ProductListPageProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCupcakes = MOCK_CUPCAKES.filter(c => {
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-16 animate-in slide-in-from-bottom-10 duration-1000">
      <div className="space-y-10">
        <div className="text-center md:text-left space-y-4">
          <span className="text-[#e29578] font-bold uppercase tracking-[0.4em] text-[10px]">The Boutique Menu</span>
          <h1 className="text-5xl font-serif italic text-[#4a3728]">Discover Our Collection</h1>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between">
          <div className="flex flex-wrap items-center gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-3.5 rounded-full font-bold text-[10px] uppercase tracking-[0.2em] transition-all ${
                  selectedCategory === cat 
                  ? 'bg-[#4a3728] text-white shadow-xl' 
                  : 'bg-white text-[#4a3728]/40 border border-[#e29578]/10 hover:border-[#e29578]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80 group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-[#4a3728]/20 group-focus-within:text-[#e29578] transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="Search flavors..." 
              className="w-full pl-14 pr-6 py-4 bg-white border border-[#e29578]/10 rounded-full focus:outline-none focus:ring-1 focus:ring-[#e29578]/30 transition-all text-xs font-bold text-[#4a3728]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {filteredCupcakes.map((cupcake) => (
          <div 
            key={cupcake.id} 
            className="group bg-white rounded-[3.5rem] p-5 border border-[#e29578]/5 hover:shadow-2xl hover:shadow-[#4a3728]/5 transition-all duration-700"
          >
            <Link to={`/product/${cupcake.id}`} className="block relative aspect-[4/5] rounded-[2.8rem] overflow-hidden mb-8">
              <img 
                src={cupcake.image} 
                alt={cupcake.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute top-5 left-5 bg-white/90 text-[#4a3728] text-[8px] font-bold uppercase tracking-[0.3em] px-4 py-2 rounded-full backdrop-blur-sm shadow-sm">
                {cupcake.category}
              </div>
            </Link>

            <div className="px-4 space-y-6">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="text-2xl font-serif text-[#4a3728]">{cupcake.name}</h3>
                  <div className="flex items-center gap-1.5">
                    <Star size={12} className="text-[#e29578] fill-[#e29578]" />
                    <span className="text-[10px] font-bold text-[#4a3728]/30 uppercase tracking-widest">{cupcake.rating} Rating</span>
                  </div>
                </div>
                <span className="text-xl font-pacifico text-[#e29578]">${cupcake.price.toFixed(2)}</span>
              </div>
              
              <p className="text-[#4a3728]/50 text-xs leading-relaxed line-clamp-2 font-medium">
                {cupcake.description}
              </p>

              <button 
                onClick={(e) => {
                  e.preventDefault();
                  onAddToCart(cupcake);
                }}
                className="w-full bg-[#f8edeb] text-[#e29578] hover:bg-[#4a3728] hover:text-white font-bold py-4.5 rounded-full flex items-center justify-center gap-3 transition-all uppercase text-[9px] tracking-[0.2em]"
              >
                <Plus size={14} /> Add to Box
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredCupcakes.length === 0 && (
        <div className="py-32 text-center space-y-6">
          <div className="text-5xl grayscale opacity-20">🧁</div>
          <h2 className="text-2xl font-serif italic text-[#4a3728]/40">No flavors found in this collection...</h2>
        </div>
      )}
    </div>
  );
};

export default ProductListPage;
