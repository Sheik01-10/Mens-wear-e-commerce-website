import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Youtube, ArrowRight, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-noir-950 text-white mt-24">
      {/* Newsletter */}
      <div className="border-b border-noir-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-gold-500 mb-3">
                Stay Connected
              </p>
              <h3 className="font-cormorant font-light text-4xl md:text-5xl text-white leading-tight">
                Subscribe to our<br />
                <em className="italic text-gold-400">Newsletter</em>
              </h3>
            </div>
            <div>
              <p className="font-dm text-sm text-noir-400 mb-6 leading-relaxed">
                Be the first to know about new collections, exclusive offers,<br className="hidden md:block" />
                and private events. No spam — only the finest curation.
              </p>
              <form
                className="flex gap-0"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-4 py-3.5 bg-noir-900 border border-noir-700 text-white font-dm text-sm focus:outline-none focus:border-gold-500 placeholder:text-noir-500 transition-colors"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-gold-500 text-noir-950 font-montserrat font-semibold text-xs tracking-[0.2em] uppercase hover:bg-gold-400 transition-colors flex items-center gap-2"
                >
                  Subscribe <ArrowRight size={14} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="font-cormorant font-light text-3xl tracking-[0.2em] text-white block mb-6">
              MAISON NOIR
            </Link>
            <p className="font-dm text-sm text-noir-400 leading-relaxed mb-8 max-w-xs">
              A premium menswear brand dedicated to the art of refined dressing. Where craftsmanship meets contemporary elegance.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: Instagram, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Facebook, href: '#' },
                { icon: Youtube, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 border border-noir-700 flex items-center justify-center text-noir-400 hover:text-white hover:border-gold-500 hover:text-gold-500 transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-montserrat text-xs tracking-[0.25em] uppercase text-white mb-6">
              Collections
            </h4>
            <ul className="space-y-3">
              {['New Arrivals', 'Best Sellers', 'Shirts', 'T-Shirts', 'Jeans', 'Formal Wear', 'Accessories'].map((item) => (
                <li key={item}>
                  <Link
                    to="/shop"
                    className="font-dm text-sm text-noir-400 hover:text-gold-400 transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-montserrat text-xs tracking-[0.25em] uppercase text-white mb-6">
              Information
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Contact', href: '/contact' },
                { label: 'Size Guide', href: '/size-guide' },
                { label: 'Care Guide', href: '/care' },
                { label: 'Sustainability', href: '/sustainability' },
                { label: 'Press', href: '/press' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="font-dm text-sm text-noir-400 hover:text-gold-400 transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-montserrat text-xs tracking-[0.25em] uppercase text-white mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-gold-500 mt-0.5 flex-shrink-0" />
                <span className="font-dm text-sm text-noir-400 leading-relaxed">
                  24 Rue du Faubourg<br />
                  Paris, France 75001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-gold-500 flex-shrink-0" />
                <a href="tel:+33123456789" className="font-dm text-sm text-noir-400 hover:text-gold-400 transition-colors">
                  +33 1 23 45 67 89
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-gold-500 flex-shrink-0" />
                <a href="mailto:hello@maisonnoir.com" className="font-dm text-sm text-noir-400 hover:text-gold-400 transition-colors">
                  hello@maisonnoir.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-noir-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-dm text-xs text-noir-500">
            © 2024 Maison Noir. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Returns'].map((item) => (
              <Link key={item} to="#" className="font-dm text-xs text-noir-500 hover:text-gold-400 transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
