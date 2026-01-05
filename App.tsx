
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ShoppingCart, Heart, User, History, Home as HomeIcon } from 'lucide-react';
import { Cupcake, Order, DailyRecommendation } from './types';
import { MOCK_CUPCAKES } from './constants';
import { getDailyRecommendation } from './services/geminiService';

// Pages
import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderHistoryPage from './pages/OrderHistoryPage';

const App: React.FC = () => {
  const [cart, setCart] = useState<{cupcake: Cupcake, quantity: number, selectedSize?: string}[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [recommendation, setRecommendation] = useState<DailyRecommendation | null>(null);

  useEffect(() => {
    const fetchRec = async () => {
      const rec = await getDailyRecommendation();
      setRecommendation(rec);
    };
    fetchRec();
  }, []);

  const addToCart = (cupcake: Cupcake, size: string = 'Classic') => {
    setCart(prev => {
      const existing = prev.find(item => item.cupcake.id === cupcake.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          (item.cupcake.id === cupcake.id && item.selectedSize === size) 
          ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { cupcake, quantity: 1, selectedSize: size }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.cupcake.id !== id));
  };

  const clearCart = () => setCart([]);

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col pb-20 md:pb-0">
        {/* 精致顶部导航 */}
        <nav className="bg-[#fdfaf7]/90 backdrop-blur-lg sticky top-0 z-50 border-b border-[#e29578]/10 px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[#4a3728] rounded-full flex items-center justify-center text-white text-xl">
               🧁
            </div>
            <span className="text-2xl font-serif italic text-[#4a3728]">Cupcake<span className="font-pacifico text-[#e29578] not-italic ml-1">Haven</span></span>
          </Link>
          
          <div className="hidden md:flex gap-12 items-center font-bold text-[#4a3728]/60 text-xs uppercase tracking-[0.2em]">
            <Link to="/" className="hover:text-[#4a3728] transition-colors border-b-2 border-transparent hover:border-[#e29578]">Home</Link>
            <Link to="/products" className="hover:text-[#4a3728] transition-colors border-b-2 border-transparent hover:border-[#e29578]">Boutique</Link>
            <Link to="/orders" className="hover:text-[#4a3728] transition-colors border-b-2 border-transparent hover:border-[#e29578]">History</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/checkout" className="relative p-2.5 bg-white border border-[#e29578]/20 rounded-full text-[#4a3728] hover:bg-[#f8edeb] transition-colors group">
              <ShoppingCart size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#e29578] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-md">
                  {cart.reduce((acc, curr) => acc + curr.quantity, 0)}
                </span>
              )}
            </Link>
          </div>
        </nav>

        {/* 主内容区域 */}
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12">
          <Routes>
            <Route path="/" element={<HomePage recommendation={recommendation} />} />
            <Route path="/products" element={<ProductListPage onAddToCart={(c) => addToCart(c, 'Classic')} />} />
            <Route path="/product/:id" element={<ProductDetailPage onAddToCart={addToCart} />} />
            <Route path="/checkout" element={<CheckoutPage cart={cart as any} onRemove={removeFromCart} onComplete={addOrder} clearCart={clearCart} />} />
            <Route path="/orders" element={<OrderHistoryPage orders={orders} />} />
          </Routes>
        </main>

        {/* 移动端底部栏 */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#e29578]/10 flex justify-around py-4 px-2 z-50 rounded-t-3xl shadow-[0_-10px_30px_rgba(74,55,40,0.05)]">
          <Link to="/" className="flex flex-col items-center text-[#4a3728]/40 hover:text-[#4a3728]">
            <HomeIcon size={22} />
            <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">Home</span>
          </Link>
          <Link to="/products" className="flex flex-col items-center text-[#4a3728]/40 hover:text-[#4a3728]">
            <ShoppingCart size={22} />
            <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">Menu</span>
          </Link>
          <Link to="/orders" className="flex flex-col items-center text-[#4a3728]/40 hover:text-[#4a3728]">
            <History size={22} />
            <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">Order</span>
          </Link>
          <Link to="/checkout" className="flex flex-col items-center text-[#4a3728]/40 hover:text-[#4a3728]">
            <User size={22} />
            <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">Mine</span>
          </Link>
        </div>
      </div>
    </Router>
  );
};

export default App;
