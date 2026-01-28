import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, X, Apple, QrCode } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { loginGoogle, auth } from './lib/firebase';
import SmartImage from './components/SmartImage';

// Dữ liệu mẫu (Chỉ cần tên, ảnh sẽ tự tìm)
const PRODUCTS = [
  { id: 1, name: "iPhone 17 Pro Max", price: 34990000, cat: "iPhone" },
  { id: 2, name: "MacBook Air M3", price: 24990000, cat: "Mac" },
  { id: 3, name: "Apple Vision Pro", price: 89990000, cat: "Vision" },
  { id: 4, name: "iPad Pro M4 13 inch", price: 32000000, cat: "iPad" },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [coins, setCoins] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  // Xử lý đăng nhập
  const handleLogin = async () => {
    const u = await loginGoogle();
    if (u) {
      setUser(u);
      alert(`Chào ${u.displayName}! Tặng bạn 100 xu khởi nghiệp.`);
      setCoins(100);
    }
  };

  // Điểm danh nhận xu
  const dailyCheckIn = () => {
    if (!user) return alert("Đăng nhập đi phen!");
    setCoins(prev => prev + 1000); // 1 xu = 1 đồng
    alert("Đã điểm danh! +1000 xu.");
  };

  // Component Thanh Toán (Modal)
  const PaymentModal = () => (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md animate-bounce-in">
        <h2 className="text-xl font-bold mb-4">Thanh toán {cart.reduce((a,b)=>a+b.price,0).toLocaleString()}đ</h2>
        
        <div className="space-y-3">
          <button className="w-full p-3 border rounded-xl flex gap-3 hover:bg-gray-50">
            💳 Thẻ Tín Dụng / Visa
          </button>
          <button className="w-full p-3 border rounded-xl flex gap-3 hover:bg-gray-50">
            <QrCode /> Quét QR Ngân hàng (VietQR)
          </button>
          {/* Ảnh QR của ông Thắng ở đây */}
          <div className="flex justify-center my-2">
             <img src="LINK_QR_CUA_ONG_O_DAY" alt="QR Payment" className="w-32 h-32 object-contain" />
          </div>
          
          <div className="flex gap-2 mt-4">
             <input placeholder="Mã Voucher (SHOOPEE)" className="border p-2 rounded flex-1" />
             <button className="bg-gray-800 text-white px-4 rounded">Áp dụng</button>
          </div>
        </div>

        <button onClick={() => setShowPayment(false)} className="mt-6 w-full py-3 bg-red-500 text-white rounded-xl font-bold">
          Đóng lại
        </button>
      </div>
    </div>
  );

  return (
    <BrowserRouter>
      <div className="min-h-screen pb-20">
        {/* === NAVBAR === */}
        <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md text-white z-40 h-14 flex items-center justify-between px-4 lg:px-20">
          <div className="flex items-center gap-2">
            <Apple /> {/* Logo trái */}
            <span className="font-bold text-lg hidden sm:block">Apple Meo Meo</span>
          </div>

          {/* Menu Desktop */}
          <div className="hidden md:flex gap-6 text-sm text-gray-300">
            {['Store', 'Mac', 'iPad', 'iPhone', 'Support'].map(item => (
              <a key={item} href="#" className="hover:text-white transition">{item}</a>
            ))}
          </div>

          <div className="flex gap-4 items-center">
            <Search className="w-5 h-5 cursor-pointer" />
            <div className="relative cursor-pointer" onClick={() => setShowPayment(true)}>
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-xs w-4 h-4 rounded-full flex items-center justify-center">{cart.length}</span>}
            </div>
            
            {user ? (
               <div className="flex items-center gap-2 cursor-pointer">
                 <img src={user.photoURL} className="w-6 h-6 rounded-full" />
                 <span className="text-xs">{coins} xu</span>
               </div>
            ) : (
               <User className="w-5 h-5 cursor-pointer" onClick={handleLogin} />
            )}

            <Menu className="md:hidden w-5 h-5" onClick={() => setIsMenuOpen(!isMenuOpen)} />
          </div>
        </nav>

        {/* === MOBILE MENU === */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{x: '100%'}} animate={{x: 0}} exit={{x: '100%'}}
              className="fixed inset-0 bg-black z-50 p-8 text-white md:hidden"
            >
              <X className="absolute top-4 right-4" onClick={() => setIsMenuOpen(false)} />
              <div className="mt-10 flex flex-col gap-6 text-2xl font-bold">
                {['Store', 'Mac', 'iPad', 'iPhone'].map(item => <a key={item} href="#">{item}</a>)}
                <button onClick={handleLogin} className="text-left text-blue-400">Đăng nhập</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* === MAIN CONTENT === */}
        <div className="pt-20 px-4 max-w-7xl mx-auto">
          {/* Banner */}
          <motion.div 
            initial={{opacity: 0, y: 50}} animate={{opacity: 1, y: 0}}
            className="bg-black text-white rounded-3xl p-10 text-center mb-12 relative overflow-hidden"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">iPhone 17 Pro</h1>
            <p className="text-gray-400 mb-6">Titanium. Mạnh mẽ. Meo meo.</p>
            <button className="bg-blue-600 px-6 py-2 rounded-full hover:scale-105 transition">Mua ngay</button>
            <button onClick={dailyCheckIn} className="ml-4 text-blue-400 underline">Điểm danh nhận quà</button>
          </motion.div>

          {/* Product Grid */}
          <h2 className="text-3xl font-bold mb-6">Sản phẩm mới nhất</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map(p => (
              <motion.div 
                key={p.id}
                whileHover={{ y: -10 }}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all cursor-pointer group"
              >
                <div className="h-56 w-full mb-4 overflow-hidden">
                  {/* Tự động lấy ảnh nè */}
                  <SmartImage keyword={p.name} className="w-full h-full object-contain group-hover:scale-110 transition duration-500" />
                </div>
                <h3 className="font-bold text-lg">{p.name}</h3>
                <div className="flex justify-between items-center mt-4">
                  <span>{p.price.toLocaleString()}đ</span>
                  <button 
                    onClick={() => setCart([...cart, p])}
                    className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm hover:bg-blue-700"
                  >
                    + Thêm
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Modal Thanh Toán */}
        {showPayment && <PaymentModal />}
      </div>
    </BrowserRouter>
  );
}