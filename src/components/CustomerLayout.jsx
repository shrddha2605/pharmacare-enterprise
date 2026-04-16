import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Heart, Leaf, LogIn } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';

const CustomerLayout = () => {
  const navigate = useNavigate();
  const { cart } = useAppData();
  
  // Calculate total items in cart safely
  const cartItemCount = cart.reduce((total, item) => total + (item.qty || 1), 0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Customer Header */}
      <header className="bg-white border-b-2 border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            onClick={() => navigate('/shop')} 
            className="font-extrabold text-2xl text-action-black flex items-center tracking-tight cursor-pointer"
          >
            <Leaf className="w-6 h-6 mr-2 text-green-500" />
            Pharma<span className="text-gray-400 font-medium">Care</span>
          </div>

          <nav className="hidden md:flex space-x-8 items-center font-bold text-gray-500">
            <Link to="/shop" className="hover:text-action-black transition">Store</Link>
            <Link to="/profile" className="hover:text-action-black transition">Prescriptions</Link>
            <Link to="/profile" className="hover:text-action-black transition">Consult Doctor</Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link to="/profile" className="text-gray-400 hover:text-action-red transition">
              <Heart className="w-5 h-5" />
            </Link>
            <button 
              onClick={() => navigate('/checkout')}
              className="relative text-gray-400 hover:text-action-black transition"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-yellow text-xs font-black w-4 h-4 rounded-full flex items-center justify-center text-action-black border border-action-black animate-pulse">
                  {cartItemCount}
                </span>
              )}
            </button>
            <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>
            <Link to="/profile" className="hidden sm:flex items-center space-x-2 text-sm font-bold text-action-black bg-brand-lightYellow px-3 py-1.5 rounded-full border border-brand-yellow hover:bg-yellow-100 transition">
              <User className="w-4 h-4" />
              <span>My Account</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-8 relative">
        <Outlet />
      </main>

      {/* Customer Footer */}
      <footer className="bg-white border-t-2 border-gray-200 py-8 mt-12 text-center text-sm font-medium text-gray-400">
        <p>© 2026 PharmaCare B2C Portal. Empowering Patient Health.</p>
      </footer>
    </div>
  );
};

export default CustomerLayout;
