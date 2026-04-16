import React from 'react';
import { Users, MoreVertical, Plus } from 'lucide-react';

const Customers = () => {
  const dummyCustomers = [
    { id: 101, name: 'Alice Smith', phone: '(555) 123-4567', lastVisit: '2026-04-10', totalSpent: '$450.00' },
    { id: 102, name: 'Bob Johnson', phone: '(555) 987-6543', lastVisit: '2026-04-12', totalSpent: '$120.50' },
    { id: 103, name: 'Charlie Davis', phone: '(555) 456-7890', lastVisit: '2026-04-14', totalSpent: '$890.00' },
    { id: 104, name: 'Diana Evans', phone: '(555) 321-0987', lastVisit: '2026-03-28', totalSpent: '$60.00' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-action-black mb-1">Customers</h1>
          <p className="text-gray-500 font-medium">Manage your patient and customer database.</p>
        </div>
        <button className="flex items-center space-x-2 bg-brand-yellow text-action-black px-4 py-2 font-bold rounded border-2 border-action-black hover:bg-yellow-400 transition-colors shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-px hover:shadow-none">
          <Plus className="w-5 h-5" />
          <span>Add Customer</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border-2 border-gray-200">
          <div className="flex items-center text-action-blue mb-4">
            <Users className="w-8 h-8 p-1.5 bg-blue-100 rounded-lg mr-3" />
            <span className="font-bold">Total Customers</span>
          </div>
          <div className="text-4xl font-extrabold text-action-black">4,291</div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-medium">
            <thead className="bg-slate-50 border-b-2 border-gray-200 uppercase text-xs tracking-wider text-gray-500">
              <tr>
                <th className="px-6 py-4">Customer Name</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Last Visit</th>
                <th className="px-6 py-4">Total Spent</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-gray-100">
              {dummyCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-action-black flex items-center">
                    <div className="w-8 h-8 rounded-full bg-brand-lightYellow text-action-black flex justify-center items-center mr-3 border border-brand-yellow">
                      {customer.name.charAt(0)}
                    </div>
                    {customer.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{customer.phone}</td>
                  <td className="px-6 py-4 text-gray-600">{customer.lastVisit}</td>
                  <td className="px-6 py-4 font-bold text-green-600">{customer.totalSpent}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-gray-400 hover:text-action-black transition-colors">
                      <MoreVertical className="w-5 h-5" />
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

export default Customers;
