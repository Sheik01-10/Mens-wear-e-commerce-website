import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ShoppingBag, Heart, Search, Menu, X, Sun, Moon, User, ChevronDown,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { searchProducts } from '../../data/products';

const navLinks = [
  { label: 'Collections', href: '/shop' },
  { label: 'New Arrivals', href: '/shop?filter=new' },
  { label: 'Best Sellers', href: '/shop?filter=bestsellers' },
  {
    label: 'Categories',
    href: '/shop',
    children: [
      { label: 'Shirts', href: '/shop?category=shirts' },
      { label: 'T-Shirts', href: '/shop?category=tshirts' },
      { label: 'Jeans', href: '/shop?category=jeans' },
      { label: 'Hoodies', href: '/shop?category=hoodies' },
      { label: 'Formal Wear', href: '/shop?category=formal' },
      { label: 'Casual Wear', href: '/shop?category=casual' },
      { label: 'Accessories', href: '/shop?category=accessories' },
    ],
  },
  { label: 'About', href: '/about' },
];

export function Header() {
  const { state, dispatch, cartCount } = useStore();
  const wishlistCount = state.wishlist.length;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<ReturnType<typeof searchProducts>>([]);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
  }, [location]);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (searchQuery.length > 1) {
      setSearchResults(searchProducts(searchQuery).slice(0, 5));
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const headerBg = scrolled || !isHome
    ? 'bg-white/95 dark:bg-noir-950/95 backdrop-blur-md border-b border-noir-100 dark:border-noir-800 shadow-sm'
    : 'bg-transparent';

  const textColor = scrolled || !isHome
    ? 'text-noir-950 dark:text-white'
    : 'text-white';

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-noir-950 dark:bg-noir-900 py-2.5 px-4 text-center overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          <span className="font-montserrat text-[10px] tracking-[0.3em] text-gold-400 uppercase px-8">
            Free shipping on orders over $300 &nbsp;&nbsp;•&nbsp;&nbsp; Complimentary gift wrapping &nbsp;&nbsp;•&nbsp;&nbsp; New arrivals every Friday &nbsp;&nbsp;•&nbsp;&nbsp; Free shipping on orders over $300 &nbsp;&nbsp;•&nbsp;&nbsp; Complimentary gift wrapping &nbsp;&nbsp;•&nbsp;&nbsp; New arrivals every Friday &nbsp;&nbsp;•&nbsp;&nbsp;
          </span>
          <span className="font-montserrat text-[10px] tracking-[0.3em] text-gold-400 uppercase px-8" aria-hidden>
            Free shipping on orders over $300 &nbsp;&nbsp;•&nbsp;&nbsp; Complimentary gift wrapping &nbsp;&nbsp;•&nbsp;&nbsp; New arrivals every Friday &nbsp;&nbsp;•&nbsp;&nbsp; Free shipping on orders over $300 &nbsp;&nbsp;•&nbsp;&nbsp; Complimentary gift wrapping &nbsp;&nbsp;•&nbsp;&nbsp; New arrivals every Friday &nbsp;&nbsp;•&nbsp;&nbsp;
          </span>
        </div>
      </div>

      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${headerBg}`}
        style={{ top: '36px' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden w-10 h-10 flex items-center justify-center transition-colors ${textColor}`}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Logo */}
            <Link
              to="/"
              className={`font-cormorant font-light text-2xl md:text-3xl tracking-[0.2em] transition-colors duration-300 ${textColor}`}
            >
              MAISON NOIR
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={link.href}
                    className={`nav-link flex items-center gap-1 transition-colors duration-300 ${
                      scrolled || !isHome
                        ? 'text-noir-600 dark:text-noir-300 hover:text-noir-950 dark:hover:text-white'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {link.label}
                    {link.children && <ChevronDown size={12} />}
                  </Link>

                  {link.children && activeDropdown === link.label && (
                    <div className="absolute top-full left-0 pt-4 w-48">
                      <div className="bg-white dark:bg-noir-900 border border-noir-100 dark:border-noir-800 shadow-luxury py-2">
                        {link.children.map((child) => (
                          <Link
                            key={child.label}
                            to={child.href}
                            className="block px-4 py-2.5 font-montserrat text-xs tracking-[0.15em] uppercase text-noir-600 dark:text-noir-300 hover:text-noir-950 dark:hover:text-white hover:bg-noir-50 dark:hover:bg-noir-800 transition-colors duration-200"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 md:gap-2">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`w-10 h-10 flex items-center justify-center transition-colors ${textColor} hover:text-gold-500`}
              >
                <Search size={18} />
              </button>

              <button
                onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
                className={`hidden md:flex w-10 h-10 items-center justify-center transition-colors ${textColor} hover:text-gold-500`}
              >
                {state.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <Link
                to="/wishlist"
                className={`relative w-10 h-10 flex items-center justify-center transition-colors ${textColor} hover:text-gold-500`}
              >
                <Heart size={18} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold-500 text-noir-950 text-[9px] font-montserrat font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                className={`relative w-10 h-10 flex items-center justify-center transition-colors ${textColor} hover:text-gold-500`}
              >
                <ShoppingBag size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold-500 text-noir-950 text-[9px] font-montserrat font-bold rounded-full flex items-center justify-center">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </Link>

              <Link
                to="/profile"
                className={`hidden md:flex w-10 h-10 items-center justify-center transition-colors ${textColor} hover:text-gold-500`}
              >
                <User size={18} />
              </Link>
            </div>
          </div>
        </div>

        {/* Search overlay */}
        <div
          className={`overflow-hidden transition-all duration-400 border-b border-noir-100 dark:border-noir-800 ${
            searchOpen ? 'max-h-24 opacity-100 bg-white dark:bg-noir-950' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 relative">
            <div className="flex items-center gap-3 border border-noir-200 dark:border-noir-700">
              <Search size={16} className="ml-4 text-noir-400" />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products, categories..."
                className="flex-1 py-3 bg-transparent text-noir-900 dark:text-white font-dm text-sm focus:outline-none placeholder:text-noir-400"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchQuery) {
                    navigate(`/shop?search=${searchQuery}`);
                    setSearchOpen(false);
                  }
                }}
              />
              <button onClick={() => setSearchOpen(false)} className="mr-4 text-noir-400 hover:text-noir-900 dark:hover:text-white">
                <X size={16} />
              </button>
            </div>
            {searchResults.length > 0 && (
              <div className="absolute left-4 right-4 top-full bg-white dark:bg-noir-900 border border-noir-100 dark:border-noir-800 shadow-luxury z-50 max-h-64 overflow-y-auto">
                {searchResults.map((p) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.id}`}
                    onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-noir-50 dark:hover:bg-noir-800 transition-colors"
                  >
                    <img src={p.images[0]} alt={p.name} className="w-10 h-12 object-cover flex-shrink-0" />
                    <div>
                      <p className="font-dm text-sm text-noir-900 dark:text-white">{p.name}</p>
                      <p className="font-cormorant text-sm text-gold-500">${p.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          menuOpen ? 'visible' : 'invisible'
        }`}
      >
        <div
          className={`absolute inset-0 bg-noir-950/60 backdrop-blur-sm transition-opacity duration-500 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute top-0 left-0 bottom-0 w-80 bg-white dark:bg-noir-950 transition-transform duration-500 ${
            menuOpen ? 'translate-x-0' : '-translate-x-full'
          } flex flex-col overflow-y-auto`}
        >
          <div className="flex items-center justify-between px-6 py-6 border-b border-noir-100 dark:border-noir-800">
            <span className="font-cormorant font-light text-2xl tracking-[0.2em] text-noir-950 dark:text-white">
              MAISON NOIR
            </span>
            <button onClick={() => setMenuOpen(false)} className="text-noir-600 dark:text-noir-300">
              <X size={22} />
            </button>
          </div>

          <nav className="flex-1 px-6 py-8">
            {navLinks.map((link) => (
              <div key={link.label}>
                <Link
                  to={link.href}
                  className="block font-montserrat text-xs tracking-[0.25em] uppercase text-noir-700 dark:text-noir-200 hover:text-noir-950 dark:hover:text-white py-4 border-b border-noir-100 dark:border-noir-800 transition-colors"
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="pl-4">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.href}
                        className="block font-dm text-sm text-noir-500 dark:text-noir-400 hover:text-noir-950 dark:hover:text-white py-2.5 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="px-6 py-6 border-t border-noir-100 dark:border-noir-800 space-y-4">
            <div className="flex items-center gap-4">
              <Link to="/profile" className="flex items-center gap-2 font-dm text-sm text-noir-600 dark:text-noir-300">
                <User size={16} /> My Profile
              </Link>
              <button
                onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
                className="flex items-center gap-2 font-dm text-sm text-noir-600 dark:text-noir-300"
              >
                {state.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                {state.theme === 'dark' ? 'Light' : 'Dark'} Mode
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
