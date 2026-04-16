import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Store, UserCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const PortalSwitcher = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // If we are currently on the customer path, we show "Switch to Admin"
  const isCustomerPortal = location.pathname.includes('/shop') || location.pathname.includes('/profile');
  
  // Don't show switcher on landing page to keep it clean
  if (location.pathname === '/') return null;

  return (
    <motion.div 
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-6 left-6 z-50 flex flex-col items-start space-y-2 bg-white p-3 rounded-2xl shadow-xl border-2 border-action-black"
    >
      <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">Developer Menu</span>
      
      {isCustomerPortal ? (
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2 rounded-xl transition text-sm font-bold border border-slate-300"
        >
          <Store className="w-4 h-4 text-primary-600" />
          <span>Switch to Admin Portal</span>
        </button>
      ) : (
        <button 
          onClick={() => navigate('/shop')}
          className="flex items-center space-x-2 bg-brand-lightYellow hover:bg-yellow-100 text-action-black px-4 py-2 rounded-xl transition text-sm font-bold border border-brand-yellow"
        >
          <UserCircle className="w-4 h-4 text-action-black" />
          <span>Switch to B2C Shop</span>
        </button>
      )}
    </motion.div>
  );
};

export default PortalSwitcher;
