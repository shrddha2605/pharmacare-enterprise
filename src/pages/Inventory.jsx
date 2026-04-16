import React, { useState } from 'react';
import { useAppData } from '../context/AppDataContext';
import { BadgeAlert, Search, Filter, Trash2, Plus, X, Save } from 'lucide-react';

const Inventory = () => {
  const { inventory, addInventoryItem, deleteInventoryItem } = useAppData();
  const [showAddRow, setShowAddRow] = useState(false);
  
  const [newItem, setNewItem] = useState({
    name: '', category: 'General', stock: 0, price: 0, expiry: '', predictedDemand: 'Medium'
  });

  const handleSave = () => {
    if (!newItem.name || !newItem.expiry) return;
    addInventoryItem(newItem);
    setShowAddRow(false);
    setNewItem({ name: '', category: 'General', stock: 0, price: 0, expiry: '', predictedDemand: 'Medium' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Inventory Management</h1>
        <button 
          onClick={() => setShowAddRow(!showAddRow)}
          className="bg-primary-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-700 flex items-center"
        >
          {showAddRow ? <><X className="w-4 h-4 mr-2"/> Cancel</> : <><Plus className="w-4 h-4 mr-2"/> Add Product</>}
        </button>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b flex items-center justify-between bg-slate-50">
           <div className="relative w-64">
             <input type="text" placeholder="Search inventory..." className="w-full pl-9 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
             <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
           </div>
           <button className="flex items-center border px-4 py-2 bg-white rounded-lg hover:bg-slate-50">
             <Filter className="w-4 h-4 mr-2" /> Filter
           </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b text-slate-600 font-medium text-sm">
                <th className="p-4">Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Price</th>
                <th className="p-4">Expiry Date</th>
                <th className="p-4">AI Demand Forecast</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y relative">
              
              {/* Inline Add Row */}
              {showAddRow && (
                <tr className="bg-blue-50 border-b-2 border-blue-200">
                  <td className="p-3">
                    <input type="text" placeholder="Name" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} className="w-full p-2 border rounded" />
                  </td>
                  <td className="p-3">
                    <select value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})} className="w-full p-2 border rounded">
                      <option>General</option><option>Painkiller</option><option>Antibiotic</option><option>Supplement</option>
                    </select>
                  </td>
                  <td className="p-3">
                    <input type="number" placeholder="Qty" value={newItem.stock} onChange={e => setNewItem({...newItem, stock: Number(e.target.value)})} className="w-20 p-2 border rounded" />
                  </td>
                  <td className="p-3">
                    <input type="number" placeholder="$" value={newItem.price} onChange={e => setNewItem({...newItem, price: Number(e.target.value)})} className="w-20 p-2 border rounded" />
                  </td>
                  <td className="p-3">
                    <input type="date" value={newItem.expiry} onChange={e => setNewItem({...newItem, expiry: e.target.value})} className="w-full p-2 border rounded" />
                  </td>
                  <td className="p-3">
                    <select value={newItem.predictedDemand} onChange={e => setNewItem({...newItem, predictedDemand: e.target.value})} className="w-full p-2 border rounded bg-white">
                      <option>High</option><option>Medium</option><option>Low</option>
                    </select>
                  </td>
                  <td className="p-3 text-right">
                    <button onClick={handleSave} className="bg-green-600 text-white p-2 rounded hover:bg-green-700 flex items-center justify-center w-full">
                      <Save className="w-4 h-4 mr-1" /> Save
                    </button>
                  </td>
                </tr>
              )}

              {/* Render Inventory Items */}
              {inventory.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 transition group">
                  <td className="p-4 font-semibold text-slate-800">{item.name}</td>
                  <td className="p-4 text-slate-600">{item.category}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${item.stock < 50 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                      {item.stock} in stock
                    </span>
                  </td>
                  <td className="p-4 text-slate-600">${typeof item.price === 'number' ? item.price.toFixed(2) : item.price}</td>
                  <td className="p-4">
                     <div className="flex items-center">
                       {new Date(item.expiry) < new Date('2025-01-01') && <BadgeAlert className="w-4 h-4 text-orange-500 mr-2" />}
                       <span className={new Date(item.expiry) < new Date('2025-01-01') ? 'text-orange-600 font-medium' : 'text-slate-600'}>{item.expiry}</span>
                     </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <span className={`w-2 h-2 rounded-full ${item.predictedDemand === 'High' ? 'bg-primary-500' : item.predictedDemand === 'Medium' ? 'bg-yellow-500' : 'bg-slate-300'}`}></span>
                      <span className="text-slate-600 text-sm">{item.predictedDemand}</span>
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <button 
                      onClick={() => deleteInventoryItem(item.id)} 
                      className="text-gray-400 hover:text-red-600 transition opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default Inventory;
