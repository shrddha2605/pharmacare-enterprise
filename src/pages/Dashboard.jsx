import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, DollarSign, Package, AlertTriangle } from 'lucide-react';
import { useAppData } from '../context/AppDataContext';

const data = [
  { name: 'Mon', revenue: 4000 },
  { name: 'Tue', revenue: 3000 },
  { name: 'Wed', revenue: 2000 },
  { name: 'Thu', revenue: 2780 },
  { name: 'Fri', revenue: 1890 },
  { name: 'Sat', revenue: 2390 },
  { name: 'Sun', revenue: 3490 },
];

const Dashboard = () => {
  const { inventory } = useAppData();
  
  const lowStockItems = inventory.filter(img => img.stock < 50);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: "Total Revenue", value: "₹45,231.89", icon: DollarSign, color: "text-green-600", bg: "bg-green-100" },
          { title: "New Customers", value: "+2350", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
          { title: "Sales", value: "+12,234", icon: TrendingUp, color: "text-primary-600", bg: "bg-primary-100" },
          { title: "Smart Alerts", value: lowStockItems.length + " Critical", icon: AlertTriangle, color: "text-red-600", bg: "bg-red-100" }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border flex items-center justify-between">
            <div>
               <p className="text-sm font-medium text-slate-500">{stat.title}</p>
               <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
            </div>
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Revenue Trends</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#0d9488" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-800">AI Alerts</h2>
            <span className="text-xs font-semibold bg-primary-100 text-primary-700 px-2 py-1 rounded-full">Beta</span>
          </div>
          <div className="space-y-4">
            {lowStockItems.map(item => (
              <div key={item.id} className="p-3 border rounded-lg bg-orange-50 border-orange-100 flex items-start space-x-3">
                 <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5" />
                 <div>
                   <p className="text-sm font-semibold text-slate-800">{item.name} is running low ({item.stock} left)</p>
                   <p className="text-xs text-slate-600 mt-1">Predicted demand is {item.predictedDemand}. Consider restocking soon.</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
