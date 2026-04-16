import React from 'react';
import { Bell, Search, Wifi, WifiOff, PlusCircle, ChevronRight } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';
import { useLocation, Link } from 'react-router-dom';

const Navbar = () => {
  const { role, isOffline } = useAppData();
  const location = useLocation();

  // Format pathname for breadcrumb
  const path = location.pathname.replace('/', '');
  const pageTitle = path ? path.charAt(0).toUpperCase() + path.slice(1) : 'Dashboard';

  return (
    <div className="h-16 bg-white border-b-2 border-gray-200 flex items-center justify-between px-6 shrink-0 z-10">
      <div className="flex items-center space-x-6">
        {/* Breadcrumb */}
        <div className="hidden md:flex items-center text-sm font-bold text-gray-500 uppercase tracking-wide">
          <span className="hover:text-action-black">Home</span>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-action-black">{pageTitle}</span>
        </div>

        <div className="relative">
          <input 
            type="text" 
            placeholder="Search menus..." 
            className="pl-9 pr-4 py-2 border-2 border-gray-200 rounded font-bold bg-white focus:outline-none focus:border-brand-yellow focus:ring-0 w-64"
          />
          <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        {/* Quick Action */}
        <Link to="/pos" className="hidden lg:flex items-center text-sm font-bold bg-brand-yellow text-action-black px-4 py-2 rounded border-2 border-action-black hover:bg-yellow-400 transition-colors">
          <PlusCircle className="w-4 h-4 mr-2" />
          New Sale
        </Link>

        {/* Sync Indicator */}
        <div className={`hidden md:flex items-center text-[10px] font-bold px-3 py-1.5 rounded uppercase tracking-wider border-2 ${isOffline ? 'bg-action-red text-white border-action-red' : 'bg-green-100 text-green-800 border-green-200'}`}>
          {isOffline ? <><WifiOff className="w-3 h-3 mr-2" /> Offline</> : <><Wifi className="w-3 h-3 mr-2" /> Synced</>}
        </div>
        
        <button className="relative p-2 text-action-black hover:text-gray-600">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-action-red rounded-full border-2 border-white"></span>
        </button>
        <div className="flex items-center space-x-3 pl-4 border-l-2 border-gray-200">
          <div className="w-10 h-10 rounded-full bg-brand-yellow flex items-center justify-center text-action-black font-extrabold border-2 border-action-black">
            JD
          </div>
          <div className="text-sm hidden sm:block">
            <p className="font-extrabold text-action-black leading-tight">John Doe</p>
            <p className="text-[10px] text-gray-500 font-bold uppercase">{role}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Navbar;
