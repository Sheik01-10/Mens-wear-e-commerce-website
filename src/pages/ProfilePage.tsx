import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Package, Heart, Settings, LogOut, ChevronRight, Edit3, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { AnimatedDiv } from '../components/ui/AnimatedSection';

const mockOrders = [
  { id: 'MN-2024-001', date: 'Dec 15, 2024', status: 'Delivered', total: 734, items: 3 },
  { id: 'MN-2024-002', date: 'Dec 22, 2024', status: 'In Transit', total: 380, items: 1 },
  { id: 'MN-2024-003', date: 'Dec 28, 2024', status: 'Processing', total: 215, items: 1 },
];

const tabs = [
  { id: 'overview', label: 'Overview', icon: User },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState('overview');
  const { state, showToast } = useStore();

  const wishlistProducts = state.wishlist
    .map((id) => getProductById(id))
    .filter(Boolean);

  const statusColor: Record<string, string> = {
    Delivered: 'text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400',
    'In Transit': 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400',
    Processing: 'text-gold-600 bg-gold-50 dark:bg-gold-900/20 dark:text-gold-400',
  };

  return (
    <div className="pt-32 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <AnimatedDiv className="mb-8">
          <p className="section-subtitle mb-3">My Account</p>
          <h1 className="section-title">Profile</h1>
        </AnimatedDiv>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-noir-50 dark:bg-noir-900 p-6 mb-4">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-noir-200 dark:bg-noir-700 rounded-full flex items-center justify-center relative">
                  <User size={28} className="text-noir-500 dark:text-noir-400" />
                  <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-gold-500 rounded-full flex items-center justify-center">
                    <Edit3 size={10} className="text-noir-950" />
                  </button>
                </div>
                <div>
                  <h3 className="font-cormorant font-medium text-lg text-noir-900 dark:text-white">Alexandre B.</h3>
                  <p className="font-dm text-xs text-noir-400">Premium Member</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <div className="flex-1 h-1 bg-gold-500 rounded-full" />
                <div className="flex-1 h-1 bg-gold-500 rounded-full" />
                <div className="flex-1 h-1 bg-gold-500 rounded-full" />
                <div className="flex-1 h-1 bg-noir-200 dark:bg-noir-700 rounded-full" />
              </div>
              <p className="font-dm text-[10px] text-noir-400 mt-1">750 / 1000 pts to Elite</p>
            </div>

            <nav className="space-y-1">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`w-full flex items-center justify-between px-4 py-3 transition-all duration-200 ${
                    activeTab === id
                      ? 'bg-noir-950 dark:bg-white text-white dark:text-noir-950'
                      : 'text-noir-600 dark:text-noir-300 hover:bg-noir-50 dark:hover:bg-noir-900 hover:text-noir-950 dark:hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={16} />
                    <span className="font-montserrat text-xs tracking-[0.15em] uppercase">{label}</span>
                  </span>
                  <ChevronRight size={14} />
                </button>
              ))}
              <button
                onClick={() => showToast('Signed out', 'info')}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
              >
                <LogOut size={16} />
                <span className="font-montserrat text-xs tracking-[0.15em] uppercase">Sign Out</span>
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === 'overview' && (
              <AnimatedDiv className="space-y-6">
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { label: 'Total Orders', value: '12', sub: 'All time' },
                    { label: 'Wishlist Items', value: String(wishlistProducts.length), sub: 'Saved' },
                    { label: 'Loyalty Points', value: '750', sub: 'Redeemable' },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-noir-50 dark:bg-noir-900 p-5 text-center">
                      <div className="font-cormorant font-light text-4xl text-gold-500 mb-1">{stat.value}</div>
                      <div className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-700 dark:text-noir-300">{stat.label}</div>
                      <div className="font-dm text-xs text-noir-400 mt-0.5">{stat.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Recent orders */}
                <div className="bg-noir-50 dark:bg-noir-900 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-cormorant font-medium text-xl text-noir-950 dark:text-white">Recent Orders</h3>
                    <button onClick={() => setActiveTab('orders')} className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-gold-500 hover:text-gold-600">
                      View All
                    </button>
                  </div>
                  {mockOrders.slice(0, 2).map((order) => (
                    <div key={order.id} className="flex items-center justify-between py-3 border-b border-noir-100 dark:border-noir-800 last:border-0">
                      <div>
                        <p className="font-dm text-sm font-medium text-noir-900 dark:text-white">{order.id}</p>
                        <p className="font-dm text-xs text-noir-400">{order.date} · {order.items} items</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-2.5 py-1 font-montserrat text-[9px] tracking-[0.15em] uppercase rounded-sm ${statusColor[order.status]}`}>
                          {order.status}
                        </span>
                        <span className="font-cormorant font-semibold text-lg text-noir-950 dark:text-white">${order.total}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedDiv>
            )}

            {activeTab === 'orders' && (
              <AnimatedDiv>
                <h2 className="font-cormorant font-medium text-2xl text-noir-950 dark:text-white mb-6">Order History</h2>
                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div key={order.id} className="bg-noir-50 dark:bg-noir-900 p-5">
                      <div className="flex items-center justify-between mb-3 flex-wrap gap-3">
                        <div>
                          <p className="font-cormorant font-medium text-xl text-noir-900 dark:text-white">{order.id}</p>
                          <p className="font-dm text-xs text-noir-400">{order.date} · {order.items} items</p>
                        </div>
                        <span className={`px-3 py-1.5 font-montserrat text-[10px] tracking-[0.15em] uppercase ${statusColor[order.status]}`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-cormorant font-semibold text-2xl text-noir-950 dark:text-white">${order.total}</span>
                        <div className="flex gap-2">
                          <Link to="/order-tracking" className="btn-outline text-xs py-2">Track Order</Link>
                          <button className="font-dm text-xs text-noir-400 hover:text-gold-500 transition-colors">
                            Reorder
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedDiv>
            )}

            {activeTab === 'wishlist' && (
              <AnimatedDiv>
                <h2 className="font-cormorant font-medium text-2xl text-noir-950 dark:text-white mb-6">
                  Saved Items ({wishlistProducts.length})
                </h2>
                {wishlistProducts.length === 0 ? (
                  <div className="text-center py-16">
                    <Heart size={40} className="mx-auto text-noir-200 dark:text-noir-700 mb-4" />
                    <p className="font-cormorant text-2xl text-noir-400 mb-4">Your wishlist is empty</p>
                    <Link to="/shop" className="btn-primary">Explore Collections</Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {wishlistProducts.map((p) => p && (
                      <Link key={p.id} to={`/product/${p.id}`} className="bg-noir-50 dark:bg-noir-900 group">
                        <div className="aspect-[3/4] overflow-hidden">
                          <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="p-3">
                          <h4 className="font-cormorant font-medium text-base text-noir-900 dark:text-white truncate">{p.name}</h4>
                          <p className="font-cormorant text-lg text-gold-500">${p.price}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </AnimatedDiv>
            )}

            {activeTab === 'settings' && (
              <AnimatedDiv className="space-y-6">
                <h2 className="font-cormorant font-medium text-2xl text-noir-950 dark:text-white mb-6">Account Settings</h2>

                <div className="bg-noir-50 dark:bg-noir-900 p-6 space-y-4">
                  <h3 className="font-montserrat text-xs tracking-[0.2em] uppercase text-noir-700 dark:text-noir-300 mb-4">Personal Information</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">First Name</label>
                      <input className="input-luxury" defaultValue="Alexandre" />
                    </div>
                    <div>
                      <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">Last Name</label>
                      <input className="input-luxury" defaultValue="Beaumont" />
                    </div>
                  </div>
                  <div>
                    <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">Email</label>
                    <input className="input-luxury" type="email" defaultValue="alexandre@maisonnoir.com" />
                  </div>
                  <button onClick={() => showToast('Profile updated!', 'success')} className="btn-primary">
                    Save Changes
                  </button>
                </div>

                <div className="bg-noir-50 dark:bg-noir-900 p-6 space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin size={16} className="text-gold-500" />
                    <h3 className="font-montserrat text-xs tracking-[0.2em] uppercase text-noir-700 dark:text-noir-300">Saved Address</h3>
                  </div>
                  <p className="font-dm text-sm text-noir-600 dark:text-noir-400">
                    123 Luxury Avenue, Apt 4<br />New York, NY 10001<br />United States
                  </p>
                  <button className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-gold-500 hover:text-gold-600 transition-colors">
                    Edit Address
                  </button>
                </div>
              </AnimatedDiv>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
