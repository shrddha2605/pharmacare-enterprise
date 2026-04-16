import React from 'react';
import { useAppData } from '../../context/AppDataContext';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cart, updateCartQty, removeFromCart } = useAppData();
  const navigate = useNavigate();

  // Billing Math
  const subtotal = cart.reduce((total, item) => total + (item.price * (item.qty || 1)), 0);
  const gst = subtotal * 0.05; // 5% GST
  const deliveryFee = subtotal > 0 ? 2.00 : 0; // Flat $2 delivery fee if cart isn't empty
  const total = subtotal + gst + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center space-y-6">
        <div className="w-32 h-32 bg-gray-100 rounded-full mx-auto flex items-center justify-center text-5xl">🛒</div>
        <h1 className="text-3xl font-black text-action-black">Your Cart is Empty</h1>
        <p className="text-gray-500 font-medium">Looks like you haven't added any medicines to your cart yet.</p>
        <button 
          onClick={() => navigate('/shop')}
          className="bg-action-black text-white px-8 py-3 rounded-xl font-bold shadow-[4px_4px_0px_#FFD101] hover:translate-y-px transition"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
      {/* Left Column: Editable Cart Items */}
      <div className="lg:col-span-2 space-y-6">
        <div className="flex items-center justify-between border-b-2 border-gray-200 pb-4">
          <h1 className="text-2xl font-black text-action-black">Shopping Cart</h1>
          <span className="font-bold text-gray-500">{cart.length} Items</span>
        </div>

        <div className="space-y-4">
          {cart.map(item => (
            <div key={item.id} className="bg-white p-6 rounded-2xl border-2 border-gray-200 flex flex-col sm:flex-row justify-between items-center sm:items-start transition hover:border-action-black">
              <div className="flex items-center space-x-6 w-full sm:w-auto">
                <div className="w-16 h-16 bg-slate-50 border-2 border-gray-100 rounded-xl flex items-center justify-center text-2xl shrink-0">💊</div>
                <div>
                  <h3 className="font-extrabold text-action-black text-lg">{item.name}</h3>
                  <p className="text-sm font-bold text-gray-400 mb-2">{item.category}</p>
                  <span className="font-black text-action-blue">${typeof item.price === 'number' ? item.price.toFixed(2) : item.price} / unit</span>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center space-x-6 mt-4 sm:mt-0 w-full sm:w-auto justify-between sm:justify-end border-t-2 sm:border-none pt-4 sm:pt-0 border-gray-100">
                <div className="flex items-center bg-gray-100 rounded-lg border-2 border-gray-200">
                  <button onClick={() => updateCartQty(item.id, -1)} className="p-2 text-gray-500 hover:text-action-black transition">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-black w-8 text-center">{item.qty || 1}</span>
                  <button onClick={() => updateCartQty(item.id, 1)} className="p-2 text-gray-500 hover:text-action-black transition">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="text-right flex flex-col items-end">
                  <span className="font-black text-lg text-action-black mb-2">
                    ${(item.price * (item.qty || 1)).toFixed(2)}
                  </span>
                  <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition flex items-center text-sm font-bold">
                    <Trash2 className="w-4 h-4 mr-1" /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Delivery Badges */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
           <div className="bg-brand-lightYellow p-4 rounded-xl border border-brand-yellow flex items-center">
             <ShieldCheck className="w-6 h-6 text-action-black mr-3 shrink-0" />
             <span className="text-xs font-bold text-action-black">100% Genuine Medicines</span>
           </div>
           <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 flex items-center">
             <Truck className="w-6 h-6 text-action-blue mr-3 shrink-0" />
             <span className="text-xs font-bold text-action-blue">Express Delivery</span>
           </div>
           <div className="hidden md:flex bg-green-50 p-4 rounded-xl border border-green-200 items-center">
             <Clock className="w-6 h-6 text-green-600 mr-3 shrink-0" />
             <span className="text-xs font-bold text-green-700">Arrives in 2 Hours</span>
           </div>
        </div>
      </div>

      {/* Right Column: Billing & Order Summary */}
      <div className="relative">
        <div className="bg-slate-50 border-2 border-gray-200 rounded-3xl p-8 sticky top-24">
          <h2 className="text-xl font-black text-action-black mb-6 border-b-2 border-gray-200 pb-4">Order Summary</h2>
          
          <div className="space-y-4 mb-6 text-sm font-bold">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span className="text-action-black">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>GST (5%)</span>
              <span className="text-action-black">${gst.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Delivery Fee</span>
              <span className="text-action-black">${deliveryFee.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="border-t-2 border-dashed border-gray-300 pt-6 mb-8 flex justify-between items-end">
             <div>
                <p className="text-gray-500 font-bold text-sm mb-1">Total Amount</p>
                <p className="text-3xl font-black text-action-black">${total.toFixed(2)}</p>
             </div>
          </div>

          <button className="w-full bg-brand-yellow text-action-black py-4 rounded-xl font-black text-lg border-2 border-action-black hover:bg-yellow-400 transition shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-px hover:shadow-[2px_2px_0px_rgba(0,0,0,1)] flex items-center justify-center">
            Proceed To Payment <ArrowRight className="w-5 h-5 ml-2" />
          </button>
          
          <p className="text-center text-xs font-bold text-gray-400 mt-6 mt-4">Safe & Secure Transactions</p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
