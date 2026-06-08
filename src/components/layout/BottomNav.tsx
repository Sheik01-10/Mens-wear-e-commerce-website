import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Grid3X3, ShoppingBag, Heart, User } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const navItems = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Shop', href: '/shop', icon: Grid3X3 },
  { label: 'Cart', href: '/cart', icon: ShoppingBag },
  { label: 'Wishlist', href: '/wishlist', icon: Heart },
  { label: 'Profile', href: '/profile', icon: User },
];

export function BottomNav() {
  const location = useLocation();
  const { cartCount, state } = useStore();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-noir-950 border-t border-noir-100 dark:border-noir-800 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
      <div className="flex items-center justify-around">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = location.pathname === href;
          const isCart = href === '/cart';
          const isWishlist = href === '/wishlist';
          const count = isCart ? cartCount : isWishlist ? state.wishlist.length : 0;

          return (
            <Link
              key={href}
              to={href}
              className={`flex flex-col items-center gap-1 py-3 px-4 relative transition-colors duration-200 min-w-0 flex-1 ${
                isActive
                  ? 'text-noir-950 dark:text-white'
                  : 'text-noir-400 dark:text-noir-500 hover:text-noir-700 dark:hover:text-noir-300'
              }`}
            >
              <div className="relative">
                <Icon size={20} fill={isActive ? 'currentColor' : 'none'} strokeWidth={isActive ? 1.5 : 1.8} />
                {count > 0 && (
                  <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-gold-500 text-noir-950 text-[9px] font-montserrat font-bold rounded-full flex items-center justify-center">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </div>
              <span className="font-montserrat text-[9px] tracking-[0.15em] uppercase">{label}</span>
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-gold-500" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
