import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, Package, Users, Settings } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'POS / Billing', path: '/pos', icon: ShoppingCart },
    { name: 'Inventory', path: '/inventory', icon: Package },
    { name: 'Customers', path: '/customers', icon: Users },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
      <div className="w-64 bg-white border-r h-screen hidden md:flex flex-col text-slate-700">
        <div className="h-16 flex items-center px-6 border-b font-bold text-xl text-primary-600">
          Pharmacy<span className="text-slate-800">Pro</span>
        </div>
        <div className="flex-1 py-4">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center px-6 py-3 font-medium transition-colors ${
                      isActive ? 'bg-primary-50 text-primary-600 border-r-4 border-primary-500' : 'hover:bg-slate-50 hover:text-primary-500'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
  );
};
export default Sidebar;
