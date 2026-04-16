import React from 'react';
import { useAppData } from '../context/AppDataContext';
import { Store, UserCircle, Bell, Shield, LogOut } from 'lucide-react';

const Settings = () => {
  const { role, setRole } = useAppData();

  const handleRoleChange = (e) => {
    setRole(e.target.value);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-action-black mb-1">Settings</h1>
        <p className="text-gray-500 font-medium">Manage preferences, roles, and system settings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Navigation / Tabs */}
        <div className="space-y-2">
          {['Profile', 'Store Details', 'Notifications', 'Security'].map((tab, idx) => (
            <button 
              key={idx}
              className={`w-full flex items-center px-4 py-3 font-bold rounded-lg transition-colors ${
                idx === 0 
                  ? 'bg-brand-yellow text-action-black border-2 border-action-black shadow-[2px_2px_0px_rgba(0,0,0,1)]' 
                  : 'text-gray-600 hover:bg-slate-100 hover:text-action-black'
              }`}
            >
              {idx === 0 && <UserCircle className="w-5 h-5 mr-3" />}
              {idx === 1 && <Store className="w-5 h-5 mr-3" />}
              {idx === 2 && <Bell className="w-5 h-5 mr-3" />}
              {idx === 3 && <Shield className="w-5 h-5 mr-3" />}
              {tab}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="md:col-span-3 space-y-6">
          {/* Profile Section */}
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-6">
            <h2 className="text-xl font-extrabold text-action-black mb-6">Profile Settings</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Display Name</label>
                <input 
                  type="text" 
                  defaultValue="John Doe" 
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded focus:border-brand-yellow focus:ring-0 font-medium text-action-black" 
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Simulator Role</label>
                <select 
                  value={role}
                  onChange={handleRoleChange}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded focus:border-brand-yellow focus:ring-0 font-medium text-action-black bg-white"
                >
                  <option value="Admin">Admin</option>
                  <option value="Pharmacist">Pharmacist</option>
                  <option value="Staff">Staff</option>
                </select>
                <p className="mt-2 text-xs text-gray-500 font-medium">Changing your role will adjust your simulated permissions across the platform.</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t-2 border-gray-100">
               <button className="bg-action-black text-white font-bold px-6 py-2 rounded hover:bg-gray-800 transition-colors">
                 Save Changes
               </button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-red-50 border-2 border-action-red rounded-2xl p-6">
            <h2 className="text-xl font-extrabold text-action-red mb-2">Danger Zone</h2>
            <p className="text-sm text-gray-700 mb-4 font-medium">Logging out will disconnect your active session.</p>
            <button className="flex items-center font-bold text-white bg-action-red px-4 py-2 rounded border-2 border-action-red hover:bg-red-600 transition-colors">
              <LogOut className="w-5 h-5 mr-2" />
              Sign Out
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Settings;
