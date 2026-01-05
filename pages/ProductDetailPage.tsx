
import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Star, Heart, ShoppingBag, CheckCircle2, Info, Ruler, Leaf, Scale, AlertCircle } from 'lucide-react';
import { Cupcake } from '../types';
import { MOCK_CUPCAKES } from '../constants';

interface ProductDetailPageProps {
  onAddToCart: (cupcake: Cupcake, size: string) => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const cupcake = MOCK_CUPCAKES.find(c => c.id === id);
  
  const [selectedSize, setSelectedSize] = useState(cupcake?.sizes[0] || 'Classic');
  const [added, setAdded] = useState(false);

  if (!cupcake) {
    return (
      <div className="text-center py-20 flex flex-col items-center justify-center space-y-4">
        <div className="text-5xl grayscale opacity-20">🧁</div>
        <h1 className="text-2xl font-serif italic text-[#4a3728]/40">Curation not found.</h1>
        <Link to="/products" className="text-[#e29578] font-bold uppercase text-[10px] tracking-widest border-b border-[#e29578]">Return to Menu</Link>
      </div>
    );
  }

  const handleAdd = () => {
    onAddToCart(cupcake, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-1000 pb-20">
      <button 
        onClick={() => navigate(-1)}
        className="mb-12 flex items-center gap-3 text-[#4a3728]/40 hover:text-[#4a3728] transition-colors font-bold uppercase text-[9px] tracking-[0.3em]"
      >
        <ArrowLeft size={14} /> Back to Collection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* 左侧：视觉艺术展示 */}
        <div className="space-y-10">
          <div className="relative group aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl shadow-[#4a3728]/5 border-8 border-white">
            <img 
              src={cupcake.image} 
              alt={cupcake.name} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            {cupcake.stock < 10 && (
              <div className="absolute top-8 left-8 bg-[#e29578] text-white px-5 py-2 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] shadow-lg flex items-center gap-2">
                <AlertCircle size={12} /> Limited Stock: {cupcake.stock} Left
              </div>
            )}
          </div>
          
          {/* 产品亮点卡片组 */}
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-[2.5rem] text-center space-y-2 border border-[#e29578]/5">
              <Leaf size={20} className="mx-auto text-[#e29578]/60" />
              <p className="text-[9px] font-bold uppercase tracking-widest text-[#4a3728]/40">Purity</p>
              <p className="text-xs font-bold text-[#4a3728]">100% Organic</p>
            </div>
            <div className="bg-white p-6 rounded-[2.5rem] text-center space-y-2 border border-[#e29578]/5">
              <Scale size={20} className="mx-auto text-[#e29578]/60" />
              <p className="text-[9px] font-bold uppercase tracking-widest text-[#4a3728]/40">Weight</p>
              <p className="text-xs font-bold text-[#4a3728]">~{selectedSize === 'Petit' ? '85g' : selectedSize === 'Classic' ? '120g' : '180g'}</p>
            </div>
            <div className="bg-white p-6 rounded-[2.5rem] text-center space-y-2 border border-[#e29578]/5">
              <Info size={20} className="mx-auto text-[#e29578]/60" />
              <p className="text-[9px] font-bold uppercase tracking-widest text-[#4a3728]/40">Energy</p>
              <p className="text-xs font-bold text-[#4a3728]">{cupcake.calories} kcal</p>
            </div>
          </div>
        </div>

        {/* 右侧：详细定制与购买 */}
        <div className="space-y-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-[#e29578] text-[10px] font-bold uppercase tracking-[0.3em]">
              <span className="bg-[#f8edeb] px-3 py-1 rounded-md">Artisanal Choice</span>
              <span className="w-1.5 h-1.5 bg-[#e29578]/20 rounded-full"></span>
              <div className="flex items-center gap-1.5">
                <Star size={10} className="fill-[#e29578]" /> {cupcake.rating}
              </div>
            </div>
            <h1 className="text-6xl md:text-7xl font-serif italic text-[#4a3728] leading-[1.1]">{cupcake.name}</h1>
            <p className="text-2xl text-[#4a3728]/60 font-medium leading-relaxed italic border-l-2 border-[#e29578]/20 pl-8 py-2">
              "{cupcake.description}"
            </p>
          </div>

          {/* 尺寸选择器 */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold text-[#4a3728] uppercase tracking-[0.4em] flex items-center gap-3">
              <Ruler size={14} className="text-[#e29578]" /> Select Dimensions
            </h4>
            <div className="flex gap-4">
              {cupcake.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`flex-1 py-4 rounded-3xl text-[10px] font-bold uppercase tracking-widest transition-all border ${
                    selectedSize === size 
                    ? 'bg-[#4a3728] text-white border-[#4a3728] shadow-lg shadow-[#4a3728]/20' 
                    : 'bg-white text-[#4a3728]/40 border-[#e29578]/10 hover:border-[#e29578]/40'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* 详细用料清单 */}
          <div className="space-y-6">
             <h4 className="text-[10px] font-bold text-[#4a3728] uppercase tracking-[0.4em] flex items-center gap-3">
               <Leaf size={14} className="text-[#e29578]" /> Gourmet Provenance
             </h4>
             <div className="bg-white rounded-[3rem] p-8 border border-[#e29578]/10 space-y-6 shadow-sm">
                {cupcake.detailedIngredients?.map((ing, idx) => (
                  <div key={idx} className="flex justify-between items-center group">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-[#4a3728] group-hover:text-[#e29578] transition-colors">{ing.name}</p>
                      <p className="text-[10px] text-[#4a3728]/40 uppercase tracking-widest">Sourced from {ing.origin}</p>
                    </div>
                    <CheckCircle2 size={16} className="text-[#e29578]/30 group-hover:text-[#e29578] transition-colors" />
                  </div>
                ))}
             </div>
          </div>

          {/* 购买区域 */}
          <div className="pt-12 border-t border-[#e29578]/10 space-y-10">
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <span className="text-[9px] font-bold text-[#4a3728]/30 uppercase tracking-[0.4em]">Investment per Curation</span>
                <div className="flex items-baseline gap-2">
                  <p className="text-4xl font-pacifico text-[#e29578]">
                    ${(cupcake.price * (selectedSize === 'Grand' ? 1.5 : selectedSize === 'Petit' ? 0.8 : 1)).toFixed(2)}
                  </p>
                  <span className="text-[10px] text-[#4a3728]/40 font-bold uppercase tracking-tighter">/ Incl. VAT</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-[#4a3728]/60 uppercase tracking-widest mb-1">Status</p>
                <p className={`text-xs font-bold uppercase tracking-widest ${cupcake.stock > 0 ? 'text-green-600' : 'text-rose-400'}`}>
                  {cupcake.stock > 0 ? `In Stock (${cupcake.stock} units)` : 'Out of Curation'}
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={handleAdd}
                disabled={cupcake.stock === 0}
                className={`flex-[2] font-bold py-5 rounded-full flex items-center justify-center gap-3 transition-all uppercase text-[10px] tracking-[0.3em] shadow-xl ${
                  added 
                  ? 'bg-[#4a3728] text-white shadow-[#4a3728]/20' 
                  : cupcake.stock === 0 
                  ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                  : 'btn-primary shadow-[#4a3728]/10'
                }`}
              >
                {added ? <><CheckCircle2 size={16} /> Reservation Confirmed</> : <><ShoppingBag size={16} /> Secure This Piece</>}
              </button>
              <button className="flex-1 bg-white text-[#e29578] border border-[#e29578]/20 rounded-full hover:bg-[#f8edeb] transition-colors shadow-sm font-bold text-[10px] uppercase tracking-widest">
                Wishlist
              </button>
            </div>
          </div>

          {/* 服务承诺 */}
          <div className="grid grid-cols-2 gap-4 text-[9px] text-[#4a3728]/40 font-bold uppercase tracking-[0.3em]">
            <div className="flex items-center gap-2 px-6 py-4 bg-white rounded-2xl border border-[#e29578]/5"><CheckCircle2 size={12} className="text-[#e29578]" /> Same-day preparation</div>
            <div className="flex items-center gap-2 px-6 py-4 bg-white rounded-2xl border border-[#e29578]/5"><CheckCircle2 size={12} className="text-[#e29578]" /> Fragile delivery handling</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
