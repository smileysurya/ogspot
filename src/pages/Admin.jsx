import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, ShoppingBag, UtensilsCrossed, Tag, Star,
  Users, Bell, Settings, TrendingUp, DollarSign, Package,
  ChevronRight, Menu, X, Circle
} from 'lucide-react';

const sidebarLinks = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'orders', icon: ShoppingBag, label: 'Orders' },
  { id: 'menu', icon: UtensilsCrossed, label: 'Menu' },
  { id: 'offers', icon: Tag, label: 'Weekly Offers' },
  { id: 'reviews', icon: Star, label: 'Reviews' },
  { id: 'customers', icon: Users, label: 'Customers' },
  { id: 'notifications', icon: Bell, label: 'Notifications' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

const stats = [
  { label: 'Total Orders', value: '1,247', change: '+12%', icon: ShoppingBag, color: '#FF6B00' },
  { label: 'Revenue', value: '₹1,24,300', change: '+18%', icon: DollarSign, color: '#FFC107' },
  { label: 'Customers', value: '892', change: '+8%', icon: Users, color: '#E53935' },
  { label: 'Reviews', value: '4.9★', change: '+0.1', icon: Star, color: '#4CAF50' },
];

const recentOrders = [
  { id: '#OG1247', customer: 'Rahul K.', item: 'Chicken Burger x2', amount: '₹198', status: 'Completed', color: '#4CAF50' },
  { id: '#OG1246', customer: 'Priya S.', item: 'Popcorn + Fries', amount: '₹218', status: 'Preparing', color: '#FFC107' },
  { id: '#OG1245', customer: 'Arun M.', item: 'Wings x6 + Mojito', amount: '₹228', status: 'Preparing', color: '#FFC107' },
  { id: '#OG1244', customer: 'Deepa N.', item: 'BUY1GET1 Burger', amount: '₹99', status: 'Delivered', color: '#4CAF50' },
  { id: '#OG1243', customer: 'Karthik R.', item: 'Loaded Fries', amount: '₹119', status: 'Cancelled', color: '#E53935' },
];

const popularItems = [
  { name: 'Crispy Chicken Burger', orders: 342, percent: 92 },
  { name: 'Chicken Popcorn', orders: 281, percent: 76 },
  { name: 'Chicken Wings', orders: 198, percent: 53 },
  { name: 'Loaded Fries', orders: 165, percent: 44 },
  { name: 'Refreshing Mojito', orders: 142, percent: 38 },
];

function MiniBarChart() {
  const data = [65, 78, 55, 92, 85, 70, 95, 88, 72, 91, 84, 100];
  const labels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-2 h-32">
      {data.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <motion.div initial={{ height: 0 }} animate={{ height: `${(v / max) * 100}%` }}
            transition={{ delay: i * 0.05, duration: 0.5 }}
            className="w-full rounded-t-lg" style={{ background: i === 11 ? 'linear-gradient(180deg, #FFC107, #FF6B00)' : 'rgba(255,107,0,0.3)', minHeight: '4px' }} />
          <span className="text-gray-600 text-xs">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

export default function Admin() {
  const [active, setActive] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen pt-16 flex" style={{ background: '#0f0f0f' }}>
      {/* Sidebar */}
      <div className={`fixed left-0 top-16 bottom-0 z-50 flex flex-col transition-all duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:flex`}
        style={{ width: '240px', background: '#141414', borderRight: '1px solid rgba(255,255,255,0.07)', minHeight: 'calc(100vh - 64px)' }}>
        <div className="p-4 flex-1 overflow-y-auto">
          <p className="text-gray-600 text-xs font-bold uppercase tracking-wider px-4 mb-3">Main Menu</p>
          {sidebarLinks.map(({ id, icon: Icon, label }) => (
            <button key={id} onClick={() => { setActive(id); setSidebarOpen(false); }}
              className={`sidebar-link w-full text-left ${active === id ? 'active' : ''}`}>
              <Icon size={18} />
              <span>{label}</span>
              {id === 'orders' && <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,107,0,0.2)', color: '#FF6B00' }}>3 New</span>}
            </button>
          ))}
        </div>
        <div className="p-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden"><img src="/logo.jpg" alt="" className="w-full h-full object-cover" /></div>
            <div><p className="text-white text-sm font-semibold">OG Admin</p><p className="text-gray-500 text-xs">Administrator</p></div>
          </div>
        </div>
      </div>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 overflow-auto">
        {/* Top bar */}
        <div className="sticky top-16 z-30 px-6 py-4 flex items-center justify-between" style={{ background: 'rgba(15,15,15,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="flex items-center gap-3">
            <button className="md:hidden text-white" onClick={() => setSidebarOpen(true)}><Menu size={22} /></button>
            <div>
              <h1 className="font-bold text-white text-xl capitalize">{sidebarLinks.find(l => l.id === active)?.label}</h1>
              <p className="text-gray-500 text-xs">The OG Spot — Admin Panel</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2">
              <Bell size={18} className="text-gray-400" />
              <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-red-500" />
            </button>
            <div className="w-9 h-9 rounded-full overflow-hidden" style={{ border: '2px solid #FFC107' }}>
              <img src="/logo.jpg" alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="p-6">
          {active === 'dashboard' && (
            <div className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                  <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    className="glass rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${s.color}20` }}>
                        <s.icon size={20} style={{ color: s.color }} />
                      </div>
                      <span className="text-green-400 text-xs font-bold">{s.change}</span>
                    </div>
                    <p className="font-black text-2xl text-white">{s.value}</p>
                    <p className="text-gray-400 text-sm mt-1">{s.label}</p>
                  </motion.div>
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Sales chart */}
                <div className="glass rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-white text-lg">Sales Overview</h3>
                    <span className="text-gray-500 text-sm">2024</span>
                  </div>
                  <MiniBarChart />
                </div>

                {/* Popular items */}
                <div className="glass rounded-2xl p-6">
                  <h3 className="font-bold text-white text-lg mb-6">Popular Items</h3>
                  <div className="space-y-4">
                    {popularItems.map((item, i) => (
                      <div key={item.name}>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="text-gray-300">{item.name}</span>
                          <span className="text-yellow-400 font-semibold">{item.orders} orders</span>
                        </div>
                        <div className="h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
                          <motion.div initial={{ width: 0 }} animate={{ width: `${item.percent}%` }} transition={{ delay: i * 0.1, duration: 0.7 }}
                            className="h-2 rounded-full" style={{ background: 'linear-gradient(90deg, #FF6B00, #FFC107)' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent orders */}
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-white text-lg">Recent Orders</h3>
                  <button className="text-yellow-400 text-sm font-semibold hover:underline">View All →</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-gray-500 text-left">
                        <th className="pb-3 font-semibold">Order ID</th>
                        <th className="pb-3 font-semibold">Customer</th>
                        <th className="pb-3 font-semibold hidden sm:table-cell">Items</th>
                        <th className="pb-3 font-semibold">Amount</th>
                        <th className="pb-3 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="space-y-2">
                      {recentOrders.map(o => (
                        <tr key={o.id} className="border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                          <td className="py-3 text-yellow-400 font-mono font-semibold">{o.id}</td>
                          <td className="py-3 text-white">{o.customer}</td>
                          <td className="py-3 text-gray-400 hidden sm:table-cell">{o.item}</td>
                          <td className="py-3 text-white font-semibold">{o.amount}</td>
                          <td className="py-3">
                            <span className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: `${o.color}20`, color: o.color }}>
                              {o.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Notification preview */}
              <div className="glass rounded-2xl p-6" style={{ border: '1px solid rgba(255,193,7,0.2)' }}>
                <h3 className="font-bold text-white text-lg mb-4">Push Notification Preview</h3>
                <div className="max-w-sm">
                  <div className="rounded-2xl p-4" style={{ background: 'linear-gradient(135deg, #1a0800, #2a0d00)', border: '1px solid rgba(255,107,0,0.3)' }}>
                    <div className="flex items-center gap-3 mb-3">
                      <img src="/logo.jpg" alt="" className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <p className="font-bold text-white text-sm">The OG Spot 🍗</p>
                        <p className="text-gray-500 text-xs">just now</p>
                      </div>
                    </div>
                    <p className="text-yellow-400 font-bold">🔥 Weekly Offer Alert!</p>
                    <p className="text-white text-sm mt-1">Buy 1 Get 1 Burger — Only ₹99</p>
                    <p className="text-gray-400 text-xs mt-1">Tap to Order Now →</p>
                  </div>
                  <button className="btn-primary mt-3 w-full text-sm py-2.5">Send Notification</button>
                </div>
              </div>
            </div>
          )}

          {active !== 'dashboard' && (
            <div className="flex items-center justify-center h-64">
              <div className="text-center glass rounded-3xl p-12">
                <p className="text-6xl mb-4">🚧</p>
                <h2 className="font-bold text-white text-2xl mb-2">{sidebarLinks.find(l => l.id === active)?.label}</h2>
                <p className="text-gray-400">This section is under development</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
