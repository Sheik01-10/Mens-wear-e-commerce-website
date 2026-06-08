import React, { useState } from 'react';
import { Package, Truck, CheckCircle, Clock, MapPin, Search } from 'lucide-react';
import { AnimatedDiv } from '../components/ui/AnimatedSection';

const steps = [
  { icon: CheckCircle, label: 'Order Confirmed', time: 'Dec 28, 2024 · 9:42 AM', done: true },
  { icon: Package, label: 'Processing & Packing', time: 'Dec 28, 2024 · 2:15 PM', done: true },
  { icon: Truck, label: 'Shipped', time: 'Dec 29, 2024 · 8:00 AM', done: true },
  { icon: MapPin, label: 'Out for Delivery', time: 'Dec 30, 2024 · 7:30 AM', done: false },
  { icon: CheckCircle, label: 'Delivered', time: 'Expected Dec 30, 2024', done: false },
];

export function OrderTrackingPage() {
  const [trackingInput, setTrackingInput] = useState('MN-2024-003');
  const [searched, setSearched] = useState(true);

  return (
    <div className="pt-32 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <AnimatedDiv className="text-center mb-12">
          <p className="section-subtitle mb-3">Live Updates</p>
          <h1 className="section-title">Order Tracking</h1>
        </AnimatedDiv>

        {/* Search */}
        <AnimatedDiv className="mb-10">
          <div className="flex gap-0">
            <div className="flex items-center flex-1 border border-noir-200 dark:border-noir-700 px-4">
              <Search size={16} className="text-noir-400 mr-3 flex-shrink-0" />
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder="Enter your order ID (e.g. MN-2024-001)"
                className="flex-1 py-3.5 bg-transparent font-dm text-sm text-noir-900 dark:text-white focus:outline-none placeholder:text-noir-400"
              />
            </div>
            <button
              onClick={() => setSearched(true)}
              className="px-6 py-3.5 bg-noir-950 dark:bg-white text-white dark:text-noir-950 font-montserrat text-xs tracking-[0.2em] uppercase hover:bg-gold-500 hover:text-noir-950 transition-colors"
            >
              Track
            </button>
          </div>
        </AnimatedDiv>

        {searched && (
          <AnimatedDiv className="space-y-6">
            {/* Order card */}
            <div className="bg-noir-50 dark:bg-noir-900 p-6">
              <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
                <div>
                  <p className="font-montserrat text-[10px] tracking-[0.3em] uppercase text-gold-500 mb-1">Order ID</p>
                  <p className="font-cormorant font-medium text-2xl text-noir-950 dark:text-white">{trackingInput}</p>
                </div>
                <span className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-montserrat text-[10px] tracking-[0.15em] uppercase">
                  In Transit
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-noir-200 dark:border-noir-800">
                <div>
                  <p className="font-montserrat text-[9px] tracking-[0.2em] uppercase text-noir-400 mb-1">Ordered</p>
                  <p className="font-dm text-sm text-noir-700 dark:text-noir-300">Dec 28, 2024</p>
                </div>
                <div>
                  <p className="font-montserrat text-[9px] tracking-[0.2em] uppercase text-noir-400 mb-1">Est. Delivery</p>
                  <p className="font-dm text-sm text-noir-700 dark:text-noir-300">Dec 30, 2024</p>
                </div>
                <div>
                  <p className="font-montserrat text-[9px] tracking-[0.2em] uppercase text-noir-400 mb-1">Carrier</p>
                  <p className="font-dm text-sm text-noir-700 dark:text-noir-300">FedEx Priority</p>
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="bg-noir-50 dark:bg-noir-900 p-6">
              <h3 className="font-cormorant font-medium text-xl text-noir-950 dark:text-white mb-6">Shipment Progress</h3>
              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-5 top-6 bottom-6 w-px bg-noir-200 dark:bg-noir-700" />

                <div className="space-y-6">
                  {steps.map((s, i) => {
                    const Icon = s.icon;
                    const isActive = i === steps.filter((x) => x.done).length;
                    return (
                      <div key={i} className="flex items-start gap-4 relative">
                        <div className={`relative z-10 w-10 h-10 flex items-center justify-center flex-shrink-0 rounded-full transition-all duration-300 ${
                          s.done ? 'bg-gold-500 text-noir-950'
                          : isActive ? 'bg-noir-950 dark:bg-white text-white dark:text-noir-950 animate-pulse-gold'
                          : 'bg-noir-100 dark:bg-noir-800 text-noir-400'
                        }`}>
                          <Icon size={16} />
                        </div>
                        <div className="flex-1 pt-1.5">
                          <p className={`font-montserrat text-xs tracking-[0.15em] uppercase ${
                            s.done || isActive ? 'text-noir-900 dark:text-white' : 'text-noir-400 dark:text-noir-600'
                          }`}>
                            {s.label}
                          </p>
                          <p className="font-dm text-xs text-noir-400 dark:text-noir-500 mt-0.5">{s.time}</p>
                        </div>
                        {isActive && (
                          <div className="flex items-center gap-1.5 pt-1">
                            <Clock size={12} className="text-gold-500" />
                            <span className="font-dm text-xs text-gold-500">Active</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Delivery address */}
            <div className="bg-noir-50 dark:bg-noir-900 p-6">
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={16} className="text-gold-500" />
                <h3 className="font-montserrat text-xs tracking-[0.2em] uppercase text-noir-700 dark:text-noir-300">
                  Delivery Address
                </h3>
              </div>
              <p className="font-dm text-sm text-noir-700 dark:text-noir-300 leading-relaxed">
                Alexandre Beaumont<br />
                123 Luxury Avenue, Apt 4<br />
                New York, NY 10001<br />
                United States
              </p>
            </div>
          </AnimatedDiv>
        )}
      </div>
    </div>
  );
}
