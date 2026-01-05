
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Trash2, CreditCard, ShoppingBag, ChevronRight, Gift, CheckCircle } from 'lucide-react';
import { Cupcake, Order } from '../types';

interface CheckoutPageProps {
  cart: { cupcake: Cupcake; quantity: number; selectedSize?: string }[];
  onRemove: (id: string) => void;
  onComplete: (order: Order) => void;
  clearCart: () => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ cart, onRemove, onComplete, clearCart }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'cart' | 'success'>('cart');
  
  const total = cart.reduce((acc, curr) => {
    const sizeMultiplier = curr.selectedSize === 'Grand' ? 1.5 : curr.selectedSize === 'Petit' ? 0.8 : 1;
    return acc + (curr.cupcake.price * sizeMultiplier * curr.quantity);
  }, 0);
  
  const deliveryFee = total > 30 ? 0 : 5;
  const grandTotal = total + deliveryFee;

  const handlePlaceOrder = () => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      items: [...cart] as any,
      total: grandTotal,
      date: new Date().toLocaleDateString(),
      status: 'In Progress'
    };
    onComplete(newOrder);
    setStep('success');
    clearCart();
  };

  if (cart.length === 0 && step !== 'success') {
    return (
      <div className="max-w-md mx-auto text-center py-40 space-y-8 animate-in fade-in duration-700">
        <div className="text-6xl opacity-20">🛒</div>
        <div className="space-y-3">
          <h2 className="text-3xl font-serif italic text-[#4a3728]">您的购物篮是空的</h2>
          <p className="text-[#4a3728]/40 font-medium">挑选一些精美甜点来开始您的甜蜜旅程吧。</p>
        </div>
        <Link to="/products" className="inline-block bg-[#4a3728] text-white px-12 py-5 rounded-full font-bold shadow-xl shadow-[#4a3728]/20 uppercase text-[10px] tracking-widest transition-transform hover:scale-105">
          浏览产品目录
        </Link>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="max-w-2xl mx-auto text-center py-32 space-y-10 animate-in zoom-in-95 duration-700">
        <div className="w-24 h-24 bg-[#4a3728] text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
          <CheckCircle size={48} />
        </div>
        <div className="space-y-4">
          <h2 className="text-5xl font-serif italic text-[#4a3728]">预订成功</h2>
          <p className="text-[#4a3728]/60 font-medium text-lg max-w-lg mx-auto">您的甜点正在精心准备中。我们会尽快为您送达这份甜蜜。</p>
        </div>
        <div className="max-w-sm mx-auto p-10 bg-white rounded-[3rem] border border-[#e29578]/10 shadow-xl shadow-[#4a3728]/5">
          <p className="text-[10px] font-bold text-[#e29578] uppercase tracking-[0.3em] mb-3">预计送达</p>
          <p className="text-3xl font-serif italic text-[#4a3728]">45 - 60 分钟</p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-6 pt-10">
          <Link to="/orders" className="bg-[#4a3728] text-white px-12 py-5 rounded-full font-bold shadow-xl shadow-[#4a3728]/20 uppercase text-[10px] tracking-widest">
            追踪订单
          </Link>
          <Link to="/" className="text-[#4a3728]/40 font-bold hover:text-[#4a3728] flex items-center justify-center gap-2 uppercase text-[10px] tracking-widest">
            返回精品店
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in slide-in-from-right-8 duration-700 pb-20">
      <h1 className="text-5xl font-serif italic text-[#4a3728]">确认您的<span className="text-[#e29578] font-pacifico not-italic"> 订单</span></h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* 购物车列表 */}
        <div className="lg:col-span-7 space-y-12">
          <div className="space-y-10">
            <h3 className="text-[10px] font-bold text-[#e29578] uppercase tracking-[0.3em] flex items-center gap-3">
              <ShoppingBag size={16} /> 已选中的单品
            </h3>
            
            <div className="divide-y divide-[#e29578]/10">
              {cart.map((item, idx) => (
                <div key={`${item.cupcake.id}-${idx}`} className="flex gap-8 items-center py-8 group">
                  <div className="w-32 h-32 rounded-[2rem] overflow-hidden shadow-lg border-4 border-white">
                    <img src={item.cupcake.image} alt={item.cupcake.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="text-2xl font-serif italic text-[#4a3728]">{item.cupcake.name}</h4>
                      <span className="text-xl font-pacifico text-[#e29578]">${(item.cupcake.price * (item.selectedSize === 'Grand' ? 1.5 : item.selectedSize === 'Petit' ? 0.8 : 1) * item.quantity).toFixed(2)}</span>
                    </div>
                    <p className="text-[#e29578] text-[9px] font-bold uppercase tracking-widest">{item.selectedSize} Size • {item.cupcake.category}</p>
                    <div className="flex items-center justify-between pt-4">
                      <div className="flex items-center gap-4 bg-[#f8edeb] rounded-full px-5 py-2 text-[10px] font-bold text-[#4a3728]">
                        数量: {item.quantity}
                      </div>
                      <button 
                        onClick={() => onRemove(item.cupcake.id)}
                        className="text-[#4a3728]/30 hover:text-rose-400 transition-colors uppercase text-[9px] font-bold tracking-widest flex items-center gap-2"
                      >
                        <Trash2 size={14} /> 移除
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/products" className="inline-flex items-center gap-3 text-[#4a3728] font-bold border-b-2 border-[#e29578] pb-1 uppercase text-[10px] tracking-[0.2em] hover:gap-5 transition-all">
              继续挑选 <ChevronRight size={14} />
            </Link>
          </div>

          <div className="bg-white rounded-[3.5rem] p-12 border border-[#e29578]/10 shadow-2xl shadow-[#4a3728]/5 space-y-10">
            <h3 className="text-[10px] font-bold text-[#4a3728] uppercase tracking-[0.3em] flex items-center gap-3">
              <CreditCard size={18} className="text-[#e29578]" /> 配送信息
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#4a3728]/30 uppercase tracking-widest ml-1">联系人姓名</label>
                <input type="text" className="w-full p-5 bg-[#fdfaf7] border border-[#e29578]/10 rounded-2xl outline-none font-medium text-sm focus:border-[#e29578]/40 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#4a3728]/30 uppercase tracking-widest ml-1">联系电话</label>
                <input type="text" className="w-full p-5 bg-[#fdfaf7] border border-[#e29578]/10 rounded-2xl outline-none font-medium text-sm focus:border-[#e29578]/40 transition-all" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-bold text-[#4a3728]/30 uppercase tracking-widest ml-1">配送地址</label>
                <input type="text" className="w-full p-5 bg-[#fdfaf7] border border-[#e29578]/10 rounded-2xl outline-none font-medium text-sm focus:border-[#e29578]/40 transition-all" />
              </div>
            </div>
          </div>
        </div>

        {/* 结算卡片 */}
        <div className="lg:col-span-5">
          <div className="bg-[#4a3728] rounded-[4rem] p-12 text-white sticky top-32 shadow-2xl">
            <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.4em] mb-12">费用明细 Summary</h3>
            
            <div className="space-y-6 text-white/60 font-medium">
              <div className="flex justify-between items-center">
                <span className="text-sm">商品小计</span>
                <span className="text-lg font-bold text-white">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">配送费用</span>
                <span className="text-lg font-bold text-white">${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="pt-12 mt-6 border-t border-white/10 flex justify-between items-end">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">合计总额</span>
                <span className="text-5xl font-pacifico text-[#e29578]">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={handlePlaceOrder}
              className="w-full mt-12 bg-white text-[#4a3728] font-bold py-6 rounded-full shadow-2xl transition-all hover:scale-[1.03] uppercase text-[10px] tracking-[0.4em]"
            >
              完成预订
            </button>
            
            <div className="mt-10 flex items-center justify-center gap-4 pt-6 border-t border-white/5">
               <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-xl text-[9px] font-bold uppercase tracking-widest text-white/40">
                 <Gift size={14} className="text-[#e29578]" /> 礼赠包装服务已开启
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
