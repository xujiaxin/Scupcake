
import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Heart, Star } from 'lucide-react';
import { DailyRecommendation } from '../types';

interface HomePageProps {
  recommendation: DailyRecommendation | null;
}

const HomePage: React.FC<HomePageProps> = ({ recommendation }) => {
  const fanFavorites = [
    { id: 'fav-1', img: 'https://images.unsplash.com/photo-1551404660-f13c638f382b?auto=format&fit=crop&q=80&w=600', name: 'Blueberry Blush' },
    { id: 'fav-2', img: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&q=80&w=600', name: 'Coffee Craze' },
    { id: 'fav-3', img: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=600', name: 'Salted Caramel' },
  ];

  return (
    <div className="space-y-24 animate-in fade-in duration-1000">
      {/* 优雅 Hero 区域 */}
      <section className="relative overflow-hidden rounded-[4rem] bg-[#f8edeb] p-8 md:p-24 border border-[#e29578]/10">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur rounded-full text-[#e29578] text-[10px] font-bold uppercase tracking-[0.3em] mb-8">
            <span className="w-1.5 h-1.5 bg-[#e29578] rounded-full animate-pulse"></span>
            Handcrafted with love
          </div>
          <h1 className="text-6xl md:text-8xl font-serif italic text-[#4a3728] mb-8 leading-[1]">
            Delicate <span className="font-pacifico text-[#e29578] not-italic">Treats</span> <br/>
            For Sweet Souls
          </h1>
          <p className="text-lg text-[#4a3728]/70 mb-12 leading-relaxed max-w-lg font-medium">
            我们不仅仅是在制作杯子蛋糕，我们是在编织甜蜜的梦想。每一口都是对生活热爱的精致表达。
          </p>
          <div className="flex flex-wrap gap-6">
            <Link to="/products" className="btn-primary px-12 py-5 rounded-full font-bold text-xs uppercase tracking-widest">
              Explore Menu
            </Link>
            <a href="#recommendation" className="px-12 py-5 bg-white text-[#4a3728] border border-[#e29578]/20 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#fdfaf7] transition-all">
              Daily Special
            </a>
          </div>
        </div>
        
        {/* 装饰性背景 */}
        <div className="absolute -right-16 top-1/2 -translate-y-1/2 hidden lg:block">
          <img 
            src="https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&q=80&w=1000" 
            alt="Hero Cupcake" 
            className="w-[36rem] h-[40rem] rounded-[10rem] shadow-2xl object-cover rotate-6 border-[20px] border-white/40"
          />
        </div>
      </section>

      {/* AI 每日推荐 - 更加温馨治愈 */}
      <section id="recommendation" className="space-y-16 py-12 scroll-mt-24">
        <div className="text-center space-y-4">
          <span className="text-[#e29578] font-bold uppercase tracking-[0.4em] text-[10px]">Pure Imagination</span>
          <h2 className="text-4xl font-serif italic text-[#4a3728]">Chef's Daily Inspiration</h2>
          <div className="w-24 h-[1px] bg-[#e29578]/30 mx-auto"></div>
        </div>

        {recommendation ? (
          <div className="max-w-5xl mx-auto bg-white rounded-[4rem] overflow-hidden shadow-2xl shadow-[#4a3728]/5 flex flex-col md:flex-row border border-[#e29578]/5">
            <div className="md:w-1/2 aspect-[4/5] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800" 
                alt="Recommendation" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:w-1/2 p-12 md:p-20 space-y-10 flex flex-col justify-center bg-[#fdfaf7]">
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <h3 className="text-5xl font-serif text-[#4a3728] tracking-tight">{recommendation.name}</h3>
                </div>
                <div className="text-2xl font-pacifico text-[#e29578]">${recommendation.price.toFixed(2)}</div>
              </div>
              
              <p className="text-xl text-[#4a3728]/60 leading-relaxed font-medium italic">
                "{recommendation.description}"
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#e29578] font-bold">Profile</span>
                  <p className="font-bold text-[#4a3728]">{recommendation.flavorProfile}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#e29578] font-bold">Chef's Secret</span>
                  <p className="font-bold text-[#4a3728]">{recommendation.secretIngredient}</p>
                </div>
              </div>

              <div className="pt-8 flex items-center gap-6">
                <button className="flex-1 btn-primary py-5 rounded-full font-bold uppercase text-[10px] tracking-widest">
                  Order Special
                </button>
                <button className="p-5 bg-white border border-[#e29578]/20 text-[#e29578] rounded-full hover:bg-[#f8edeb] transition-colors shadow-sm">
                  <Heart size={24} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto h-[40rem] flex flex-col items-center justify-center bg-white rounded-[4rem] border border-[#e29578]/10 animate-pulse">
             <div className="w-16 h-16 border-2 border-[#e29578]/10 border-t-[#e29578] rounded-full animate-spin mb-6"></div>
             <p className="text-[#4a3728]/40 font-bold uppercase tracking-widest text-[10px]">Curation in progress...</p>
          </div>
        )}
      </section>

      {/* 粉丝最爱 */}
      <section className="space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
          <div className="space-y-3">
            <span className="text-[#e29578] font-bold uppercase tracking-[0.4em] text-[10px]">Best Sellers</span>
            <h2 className="text-4xl font-serif italic text-[#4a3728]">Treasured Classics</h2>
          </div>
          <Link to="/products" className="text-[#4a3728] font-bold uppercase text-[10px] tracking-[0.2em] border-b-2 border-[#e29578] pb-1 hover:text-[#e29578] transition-colors">
            View All Collection
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {fanFavorites.map((fav) => (
            <div key={fav.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden mb-8 shadow-xl shadow-[#4a3728]/5">
                <img 
                  src={fav.img} 
                  alt={fav.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/80 backdrop-blur rounded-2xl flex justify-between items-center shadow-lg transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="font-bold text-xs uppercase tracking-widest">Select</span>
                  <ArrowRight size={16} />
                </div>
              </div>
              <h4 className="text-2xl font-serif text-[#4a3728] group-hover:text-[#e29578] transition-colors">{fav.name}</h4>
              <p className="text-[#e29578] font-bold text-sm mt-1">$4.50</p>
            </div>
          ))}
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-[#4a3728] -mx-4 px-4 py-24 text-center space-y-12 rounded-t-[5rem] text-white/90">
        <div className="text-4xl">✨</div>
        <div className="space-y-4">
          <h3 className="text-3xl font-serif italic">Cupcake Haven Boutique</h3>
          <p className="text-white/50 max-w-sm mx-auto font-medium text-sm leading-relaxed">
            123 Luxe Boulevard, Design District<br />
            Mon-Sun: 09:00 — 21:00
          </p>
        </div>
        <div className="flex justify-center gap-12 text-white/40 text-[10px] font-bold uppercase tracking-[0.3em]">
          <a href="#" className="hover:text-[#e29578] transition-colors">Instagram</a>
          <a href="#" className="hover:text-[#e29578] transition-colors">Pinterest</a>
          <a href="#" className="hover:text-[#e29578] transition-colors">Facebook</a>
        </div>
        <div className="pt-12 border-t border-white/5 text-white/20 text-[9px] uppercase tracking-widest">
          &copy; 2024 Cupcake Haven Boutique. Designed for sweet souls.
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
