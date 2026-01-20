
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
      {/* 优雅 Hero 区域 - 采用更柔和的文案 */}
      <section className="relative overflow-hidden rounded-[4rem] bg-[#fdfaf7] p-8 md:p-24 border border-[#e29578]/15 shadow-[0_40px_100px_-30px_rgba(74,55,40,0.08)]">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/80 backdrop-blur rounded-full text-[#e29578] text-[9px] font-bold uppercase tracking-[0.4em] mb-10 shadow-sm">
            <span className="w-1.5 h-1.5 bg-[#e29578] rounded-full animate-pulse"></span>
            L'art de la pâtisserie
          </div>
          
          <div className="space-y-4 mb-12">
            <h1 className="text-6xl md:text-8xl font-serif italic text-[#4a3728] leading-[1.1]">
              嘉欣·沁心甜点
              <span className="font-pacifico text-[#e29578] not-italic text-3xl md:text-5xl block mt-6 opacity-90">Sin's cup cake</span>
            </h1>
          </div>

          <p className="text-xl md:text-2xl text-[#4a3728]/60 mb-14 leading-relaxed max-w-lg font-medium italic border-l-2 border-[#e29578]/20 pl-8">
            “在忙碌的世界里，予你一抹温柔的甜，让时光在舌尖慢下来。”
          </p>

          <div className="flex flex-wrap gap-6">
            <Link to="/products" className="btn-primary px-14 py-6 rounded-full font-bold text-[11px] uppercase tracking-[0.3em] shadow-xl shadow-[#4a3728]/10">
              开启味蕾之旅 Explore
            </Link>
            <a href="#recommendation" className="px-14 py-6 bg-white text-[#4a3728]/80 border border-[#e29578]/20 rounded-full font-bold text-[11px] uppercase tracking-[0.3em] hover:bg-[#f8edeb] transition-all shadow-sm">
              今日灵感 Daily Special
            </a>
          </div>
        </div>
        
        {/* 装饰性背景 - 使用圆润的构图 */}
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 hidden lg:block">
          <div className="relative">
            <div className="absolute inset-0 bg-[#e29578]/5 rounded-full blur-3xl scale-110"></div>
            <img 
              src="https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&q=80&w=1000" 
              alt="Artisanal Cupcake" 
              className="relative w-[38rem] h-[42rem] rounded-[12rem] shadow-[0_50px_100px_-20px_rgba(74,55,40,0.15)] object-cover rotate-3 border-[16px] border-white/60 backdrop-blur-sm"
            />
          </div>
        </div>
      </section>

      {/* AI 每日推荐 - 更加轻盈的排版 */}
      <section id="recommendation" className="space-y-16 py-12 scroll-mt-24">
        <div className="text-center space-y-4">
          <span className="text-[#e29578] font-bold uppercase tracking-[0.5em] text-[9px]">Gourmet Selection</span>
          <h2 className="text-4xl font-serif italic text-[#4a3728]">主厨限定 · 今日推荐</h2>
          <div className="w-16 h-[2px] bg-[#e29578]/20 mx-auto rounded-full"></div>
        </div>

        {recommendation ? (
          <div className="max-w-5xl mx-auto bg-white rounded-[4rem] overflow-hidden shadow-2xl shadow-[#4a3728]/5 flex flex-col md:flex-row border border-[#e29578]/10 transition-transform hover:scale-[1.01] duration-700">
            <div className="md:w-1/2 aspect-square overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800" 
                alt="Recommendation" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:w-1/2 p-12 md:p-20 space-y-10 flex flex-col justify-center bg-[#fdfaf7]/50">
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <h3 className="text-5xl font-serif text-[#4a3728] tracking-tight">{recommendation.name}</h3>
                </div>
                <div className="text-2xl font-pacifico text-[#e29578] opacity-80">${recommendation.price.toFixed(2)}</div>
              </div>
              
              <p className="text-xl text-[#4a3728]/50 leading-relaxed font-medium italic">
                "{recommendation.description}"
              </p>
              
              <div className="grid grid-cols-2 gap-8 border-t border-[#e29578]/10 pt-10">
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#e29578] font-bold">Flavor Profile</span>
                  <p className="font-bold text-[#4a3728]/80 text-sm">{recommendation.flavorProfile}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#e29578] font-bold">Secret Ingredient</span>
                  <p className="font-bold text-[#4a3728]/80 text-sm">{recommendation.secretIngredient}</p>
                </div>
              </div>

              <div className="pt-10 flex items-center gap-6">
                <button className="flex-1 btn-primary py-5 rounded-full font-bold uppercase text-[10px] tracking-[0.4em]">
                  立即预订 Reservation
                </button>
                <button className="p-5 bg-white border border-[#e29578]/20 text-[#e29578] rounded-full hover:bg-[#f8edeb] transition-colors shadow-sm">
                  <Heart size={24} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto h-[35rem] flex flex-col items-center justify-center bg-white rounded-[4rem] border border-[#e29578]/10 animate-pulse">
             <div className="w-12 h-12 border-2 border-[#e29578]/10 border-t-[#e29578] rounded-full animate-spin mb-8"></div>
             <p className="text-[#4a3728]/40 font-bold uppercase tracking-[0.3em] text-[10px]">正在为您构思甜蜜惊喜...</p>
          </div>
        )}
      </section>

      {/* 经典珍藏 */}
      <section className="space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
          <div className="space-y-3">
            <span className="text-[#e29578] font-bold uppercase tracking-[0.5em] text-[9px]">Artisan Classics</span>
            <h2 className="text-4xl font-serif italic text-[#4a3728]">经典珍藏系列</h2>
          </div>
          <Link to="/products" className="text-[#4a3728]/60 font-bold uppercase text-[10px] tracking-[0.2em] border-b border-[#e29578]/30 pb-1 hover:text-[#e29578] hover:border-[#e29578] transition-all">
            查看全部精选 View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {fanFavorites.map((fav) => (
            <div key={fav.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden mb-8 shadow-[0_20px_50px_rgba(74,55,40,0.06)] group-hover:shadow-[0_30px_60px_rgba(74,55,40,0.12)] transition-all duration-700">
                <img 
                  src={fav.img} 
                  alt={fav.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#4a3728]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="absolute bottom-8 left-8 right-8 p-5 bg-white/90 backdrop-blur rounded-3xl flex justify-between items-center shadow-lg transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="font-bold text-[10px] uppercase tracking-[0.3em] text-[#4a3728]">查看详情 Detail</span>
                  <ArrowRight size={14} className="text-[#e29578]" />
                </div>
              </div>
              <h4 className="text-2xl font-serif italic text-[#4a3728]/80 group-hover:text-[#e29578] transition-colors">{fav.name}</h4>
              <p className="text-[#e29578] font-bold text-xs mt-2 tracking-widest">$4.50</p>
            </div>
          ))}
        </div>
      </section>

      {/* 页脚 - 氛围感拉满 */}
      <footer className="bg-[#4a3728] -mx-4 px-6 py-28 text-center space-y-16 rounded-t-[6rem] text-white/90 shadow-[0_-20px_100px_rgba(74,55,40,0.1)]">
        <div className="relative flex justify-center">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/5 rounded-full blur-2xl"></div>
           <span className="text-5xl animate-bounce-slow">🧁</span>
        </div>
        
        <div className="space-y-6">
          <h3 className="text-4xl font-serif italic tracking-wide">嘉欣·沁心甜点</h3>
          <p className="text-white/30 font-pacifico text-xl opacity-80">Sin's cup cake</p>
          <p className="text-white/40 max-w-sm mx-auto font-medium text-xs leading-relaxed uppercase tracking-[0.2em]">
            123 Luxe Boulevard, Design District<br />
            Mon — Sun : 09:00 — 21:00
          </p>
        </div>

        <div className="flex justify-center gap-16 text-white/30 text-[10px] font-bold uppercase tracking-[0.4em]">
          <a href="#" className="hover:text-[#e29578] hover:scale-110 transition-all">Instagram</a>
          <a href="#" className="hover:text-[#e29578] hover:scale-110 transition-all">Pinterest</a>
          <a href="#" className="hover:text-[#e29578] hover:scale-110 transition-all">Facebook</a>
        </div>
        
        <div className="pt-16 border-t border-white/5 text-white/10 text-[9px] uppercase tracking-[0.5em] font-medium">
          &copy; 2024 Sin's cup cake Boutique. Crafted for Gentle Souls.
        </div>
      </footer>
    </div>
  );
};

// 自定义慢速跳动动画
const style = document.createElement('style');
style.innerHTML = `
  @keyframes bounce-slow {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  .animate-bounce-slow {
    animation: bounce-slow 3s ease-in-out infinite;
  }
`;
document.head.appendChild(style);

export default HomePage;
