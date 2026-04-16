import React, { useState } from 'react';
import { Package, Heart, Bell, User, Clock, CheckCircle, ShoppingCart } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('Order History');
  const { wishlist, toggleWishlist } = useAppData();

  const tabs = [
    { label: "Order History", icon: Package },
    { label: "My Wishlist", icon: Heart },
    { label: "Medicine Reminders", icon: Bell },
    { label: "Account Settings", icon: User },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-white p-8 rounded-3xl border-2 border-gray-200 shadow-sm flex items-center space-x-6">
         <div className="w-20 h-20 bg-brand-yellow rounded-full border-4 border-action-black flex items-center justify-center text-action-black font-black text-2xl">
           JD
         </div>
         <div>
           <h1 className="text-3xl font-extrabold text-action-black">John Doe</h1>
           <p className="text-gray-500 font-bold">johndoe@example.com</p>
         </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Sidebar Nav */}
        <div className="space-y-4">
          {tabs.map((item, idx) => (
            <button 
              key={idx}
              onClick={() => setActiveTab(item.label)}
              className={`w-full flex items-center px-6 py-4 rounded-xl font-bold transition-all border-2 ${
                activeTab === item.label 
                  ? 'bg-action-black text-white border-action-black shadow-[4px_4px_0px_#FFD101]'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-action-black hover:text-action-black'
              }`}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </button>
          ))}
        </div>

        {/* Dynamic Content Pane */}
        <div className="md:col-span-2 space-y-6">
           <h2 className="text-2xl font-black text-action-black mb-4">{activeTab}</h2>
           
           {activeTab === 'Order History' && (
             <>
               {[
                 { id: "ORD-9283", date: "April 14, 2026", status: "Delivered", items: "Paracetamol 500mg, Vitamin C", total: "$6.50" },
                 { id: "ORD-8712", date: "March 20, 2026", status: "Processing", items: "Ibuprofen 400mg", total: "$2.00" }
               ].map((order, idx) => (
                 <div key={idx} className="bg-white border-2 border-gray-200 rounded-2xl p-6 mb-6">
                    <div className="flex justify-between items-center border-b-2 border-gray-100 pb-4 mb-4">
                       <div>
                         <p className="font-extrabold text-action-black">{order.id}</p>
                         <p className="text-sm font-bold text-gray-400">{order.date}</p>
                       </div>
                       <div className={`px-3 py-1 rounded font-black uppercase text-xs tracking-wider border-2 ${
                         order.status === 'Delivered' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-yellow-100 text-yellow-700 border-yellow-200'
                       }`}>
                         {order.status}
                       </div>
                    </div>
                    <div className="flex justify-between items-end">
                       <div>
                         <p className="text-sm font-bold text-gray-500 mb-1">Items:</p>
                         <p className="font-medium text-action-black">{order.items}</p>
                       </div>
                       <div className="text-right">
                         <p className="text-sm font-bold text-gray-500 mb-1">Total</p>
                         <p className="text-xl font-black text-action-black">{order.total}</p>
                       </div>
                    </div>
                 </div>
               ))}

               {/* Medicine Reminders Teaser Module */}
               <div className="mt-8 bg-brand-lightYellow border-2 border-brand-yellow rounded-2xl p-6 flex items-start space-x-4">
                  <div className="bg-action-black p-3 rounded-full text-brand-yellow shrink-0">
                     <Clock className="w-6 h-6" />
                  </div>
                  <div>
                     <h3 className="font-black text-action-black text-lg mb-1">Smart Medicine Reminders</h3>
                     <p className="text-sm font-medium text-gray-700 mb-4">You have set a reminder for <strong>Vitamin C</strong> every day at 09:00 AM.</p>
                     <button className="flex items-center text-sm font-bold bg-white border border-brand-yellow px-4 py-2 rounded text-action-black hover:bg-yellow-50 transition">
                       <CheckCircle className="w-4 h-4 mr-2 text-green-500" /> Mark as Taken Today
                     </button>
                  </div>
               </div>
             </>
           )}

           {activeTab === 'My Wishlist' && (
             <div className="space-y-4">
               {wishlist.length === 0 ? (
                 <p className="text-gray-500 font-medium">Your wishlist is currently empty.</p>
               ) : (
                 wishlist.map(med => (
                   <div key={med.id} className="bg-white border-2 border-gray-200 rounded-2xl p-6 flex justify-between items-center hover:border-brand-yellow transition">
                     <div className="flex items-center space-x-4">
                       <div className="w-12 h-12 bg-slate-50 border-2 border-gray-100 rounded-lg flex items-center justify-center text-xl">💊</div>
                       <div>
                         <h3 className="font-extrabold text-action-black">{med.name}</h3>
                         <p className="text-sm font-bold text-gray-400">{med.category}</p>
                       </div>
                     </div>
                     <div className="flex items-center space-x-4">
                       <span className="font-black text-action-blue text-lg">${typeof med.price === 'number' ? med.price.toFixed(2) : med.price}</span>
                       <button className="bg-action-black text-white p-2 rounded-lg hover:text-brand-yellow transition">
                         <ShoppingCart className="w-5 h-5" />
                       </button>
                       <button onClick={() => toggleWishlist(med)} className="bg-red-50 text-action-red p-2 rounded-lg border border-action-red hover:bg-red-100 transition">
                         <Heart className="w-5 h-5 fill-current" />
                       </button>
                     </div>
                   </div>
                 ))
               )}
             </div>
           )}

        </div>
      </div>
    </div>
  );
};

export default Profile;
