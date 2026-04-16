import React, { useState } from 'react';
import { useAppData } from '../context/AppDataContext';
import { Search } from 'lucide-react';

const POS = () => {
  const { inventory, cart, setCart } = useAppData();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('Sales');

  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      setCart(cart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...item, qty: 1, disc: 5, loose: 0, margin: 15, gst: 12 }]);
    }
  };

  const removeFromCart = (id) => setCart(cart.filter(c => c.id !== id));

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const discountTotal = cart.reduce((sum, item) => sum + (item.price * item.qty * 0.05), 0);

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col font-sans bg-gray-50 p-2">
      {/* Tabs */}
      <div className="flex space-x-2 mb-2">
        <button 
          onClick={() => setActiveTab('Sales')}
          className={`px-6 py-2 rounded-t-lg font-bold text-sm transition-colors ${activeTab === 'Sales' ? 'bg-action-red text-white' : 'bg-gray-200 text-gray-700'}`}
        >Sales</button>
        <button 
          onClick={() => setActiveTab('Purchase')}
          className={`px-6 py-2 rounded-t-lg font-bold text-sm transition-colors ${activeTab === 'Purchase' ? 'bg-action-purple text-white' : 'bg-gray-200 text-gray-700'}`}
        >Purchase inward</button>
        <button 
          onClick={() => setActiveTab('Return')}
          className={`px-6 py-2 rounded-t-lg font-bold text-sm transition-colors ${activeTab === 'Return' ? 'bg-gray-300 text-gray-800' : 'bg-gray-200 text-gray-700'}`}
        >Sales Return</button>
      </div>

      <div className="flex-1 bg-white border shadow-sm flex flex-col">
        {/* Search */}
        <div className="p-3 border-b bg-white">
           <div className="relative">
             <input 
               type="text" 
               placeholder="Search to add medicine (F2)" 
               className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded font-bold text-gray-700 focus:outline-none focus:border-brand-yellow"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
             <Search className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
           </div>
           
           {searchTerm && (
             <div className="absolute z-50 w-full md:w-1/2 mt-1 bg-white border border-gray-300 shadow-xl max-h-64 overflow-y-auto">
                {inventory.filter(i => i.name.toLowerCase().includes(searchTerm.toLowerCase())).map(item => (
                  <div key={item.id} onClick={() => {addToCart(item); setSearchTerm('');}} className="p-2 border-b hover:bg-brand-lightYellow cursor-pointer font-bold text-sm flex justify-between">
                    <span>{item.name} <span className="text-gray-500 font-normal ml-2">{item.category}</span></span>
                    <span>Rs {item.price.toFixed(2)} | B: {item.stock}</span>
                  </div>
                ))}
             </div>
           )}
        </div>

        {/* Table */}
        <div className="flex-1 overflow-x-auto">
          <table className="w-full text-left bg-white text-sm whitespace-nowrap">
            <thead className="bg-brand-yellow text-action-black font-bold uppercase sticky top-0">
              <tr>
                <th className="p-3 border-r border-yellow-500">Sr</th>
                <th className="p-3 border-r border-yellow-500">Medicine</th>
                <th className="p-3 border-r border-yellow-500">Batch</th>
                <th className="p-3 border-r border-yellow-500">Expiry</th>
                <th className="p-3 border-r border-yellow-500">Margin%</th>
                <th className="p-3 border-r border-yellow-500">Disc%</th>
                <th className="p-3 border-r border-yellow-500">Qty</th>
                <th className="p-3 border-r border-yellow-500">Loose</th>
                <th className="p-3 border-r border-yellow-500">MRP</th>
                <th className="p-3 border-r border-yellow-500">Net GST</th>
                <th className="p-3">Total</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, index) => (
                <tr key={item.id} className="border-b font-medium text-gray-800 hover:bg-gray-50">
                  <td className="p-3 border-r">{index + 1}</td>
                  <td className="p-3 border-r font-bold text-action-black">{item.name}</td>
                  <td className="p-3 border-r">BTH{item.id}</td>
                  <td className="p-3 border-r">{item.expiry.slice(0,7)}</td>
                  <td className="p-3 border-r">{item.margin}%</td>
                  <td className="p-3 border-r">{item.disc}%</td>
                  <td className="p-3 border-r">
                    <input type="number" value={item.qty} min="1" className="w-16 border px-1" readOnly />
                  </td>
                  <td className="p-3 border-r">{item.loose}</td>
                  <td className="p-3 border-r">{item.price.toFixed(2)}</td>
                  <td className="p-3 border-r">{item.gst}%</td>
                  <td className="p-3 font-bold">{(item.price * item.qty).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Interactivity Rows */}
        <div className="bg-gray-100 p-2 border-t border-b flex justify-center space-x-4">
           <button className="bg-action-blue text-white px-6 py-1.5 rounded font-bold text-sm shadow hover:bg-blue-600">Add (Alt+A)</button>
           <button className="bg-action-blue text-white px-6 py-1.5 rounded font-bold text-sm shadow hover:bg-blue-600">Delete (Del)</button>
           <button className="bg-action-blue text-white px-6 py-1.5 rounded font-bold text-sm shadow hover:bg-blue-600">Promise Order</button>
        </div>

        {/* Footer Info & Final Actions */}
        <div className="p-4 bg-white flex flex-col lg:flex-row justify-between">
           <div className="grid grid-cols-2 gap-4 mb-4 lg:mb-0">
             <div>
               <label className="block text-xs font-bold text-gray-500">Patient Name</label>
               <input type="text" className="border-b-2 border-gray-300 outline-none focus:border-brand-yellow font-bold py-1 w-full" placeholder="Walk-in Customer" />
             </div>
             <div>
               <label className="block text-xs font-bold text-gray-500">Doctor</label>
               <input type="text" className="border-b-2 border-gray-300 outline-none focus:border-brand-yellow font-bold py-1 w-full" placeholder="Self" />
             </div>
             <div>
               <label className="block text-xs font-bold text-gray-500">Mobile</label>
               <input type="text" className="border-b-2 border-gray-300 outline-none focus:border-brand-yellow font-bold py-1 w-full" placeholder="+91" />
             </div>
           </div>

           <div className="flex flex-col items-end space-y-2">
             <div className="text-right">
                <p className="text-gray-500 text-sm font-bold">Discount: <span className="text-gray-800">Rs {discountTotal.toFixed(2)}</span></p>
                <p className="text-action-black text-2xl font-extrabold mt-1">Total: Rs {total.toFixed(2)}</p>
             </div>
             <div className="flex space-x-2 mt-4">
               <button className="bg-action-black text-white px-6 py-2 rounded shadow font-bold hover:bg-gray-800">Prescription</button>
               <button className="bg-action-black text-white px-6 py-2 rounded shadow font-bold hover:bg-gray-800">Schedule</button>
               <button className="bg-white border-2 border-action-blue text-action-blue px-6 py-2 rounded shadow font-bold hover:bg-blue-50">Print & Save</button>
               <button className="bg-action-blue text-white px-6 py-2 rounded shadow font-bold hover:bg-blue-700">Save Bill (F5)</button>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};
export default POS;
