
import React from 'react';
import { Package, Clock, ChevronRight, ShoppingBag } from 'lucide-react';
import { Order } from '../types';
import { Link } from 'react-router-dom';

interface OrderHistoryPageProps {
  orders: Order[];
}

const OrderHistoryPage: React.FC<OrderHistoryPageProps> = ({ orders }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-16 animate-in slide-in-from-bottom-8 duration-1000 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
        <div className="space-y-3">
          <span className="text-[#e29578] font-bold uppercase tracking-[0.4em] text-[10px]">Your Sweet Journey</span>
          <h1 className="text-5xl font-serif italic text-[#4a3728]">预订<span className="text-[#e29578] font-pacifico not-italic"> 记录</span></h1>
        </div>
        <div className="flex items-center gap-3 text-[#4a3728] font-bold bg-white border border-[#e29578]/10 shadow-sm px-6 py-3 rounded-full uppercase text-[9px] tracking-[0.2em]">
          <Package size={16} className="text-[#e29578]" /> {orders.length} 次预订记录
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-40 bg-white rounded-[4rem] border border-[#e29578]/10 shadow-2xl shadow-[#4a3728]/5 space-y-8">
          <div className="text-6xl opacity-10">🧁</div>
          <div className="space-y-3">
            <h2 className="text-3xl font-serif italic text-[#4a3728]/40">暂无预订记录</h2>
            <p className="text-[#4a3728]/30 max-w-xs mx-auto font-medium">挑选一些精美单品来开启您的第一次法式体验。</p>
          </div>
          <Link to="/products" className="inline-block bg-[#4a3728] text-white px-12 py-5 rounded-full font-bold shadow-xl shadow-[#4a3728]/20 uppercase text-[10px] tracking-widest transition-all hover:scale-105">
            开启体验
          </Link>
        </div>
      ) : (
        <div className="space-y-10">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-[3.5rem] p-10 md:p-14 border border-[#e29578]/10 shadow-2xl shadow-[#4a3728]/5 hover:shadow-[#4a3728]/10 transition-all duration-700">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-10 pb-10 border-b border-[#e29578]/5">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="text-xl font-serif text-[#4a3728]">订单 #{order.id}</span>
                    <span className={`text-[9px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest ${
                      order.status === 'In Progress' ? 'bg-[#4a3728] text-white' : 'bg-[#f8edeb] text-[#e29578]'
                    }`}>
                      {order.status === 'In Progress' ? '准备中' : '已送达'}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-[10px] text-[#4a3728]/40 font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-2"><Clock size={14} className="text-[#e29578]" /> {order.date}</span>
                    <span className="w-1 h-1 bg-[#e29578]/30 rounded-full"></span>
                    <span>{order.items.length} 件精选单品</span>
                  </div>
                </div>
                <div className="text-4xl font-pacifico text-[#e29578]">
                  ${order.total.toFixed(2)}
                </div>
              </div>

              <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex-shrink-0 relative">
                    <img 
                      src={item.cupcake.image} 
                      alt={item.cupcake.name} 
                      className="w-24 h-24 rounded-[2rem] object-cover shadow-sm border-2 border-white"
                    />
                    <span className="absolute -top-2 -right-2 bg-[#4a3728] text-white w-7 h-7 rounded-full text-[10px] flex items-center justify-center font-bold shadow-lg border-2 border-white">
                      {item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-[#e29578]/5 flex flex-col sm:flex-row justify-between items-center gap-6">
                <button className="text-[10px] font-bold text-[#4a3728]/40 hover:text-[#4a3728] uppercase tracking-[0.3em] flex items-center gap-2 transition-colors">
                  查看预订明细 <ChevronRight size={14} />
                </button>
                <button className="w-full sm:w-auto bg-[#f8edeb] text-[#4a3728] hover:bg-[#4a3728] hover:text-white px-10 py-4 rounded-full font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-3">
                  <ShoppingBag size={18} /> 再次预订所有
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
