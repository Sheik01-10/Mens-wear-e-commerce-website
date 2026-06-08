import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const { showToast } = useStore();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signup' && form.password !== form.confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }
    showToast(mode === 'login' ? 'Welcome back!' : 'Account created!', 'success');
    navigate('/profile');
  };

  return (
    <div className="min-h-screen pt-16 flex">
      {/* Left panel — image */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg"
          alt="Maison Noir"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-noir-950/30" />
        <div className="absolute bottom-12 left-12">
          <p className="font-montserrat text-[10px] tracking-[0.4em] uppercase text-gold-300 mb-3">Luxury Menswear</p>
          <h2 className="font-cormorant font-light text-5xl text-white leading-tight">
            Dress with<br />
            <em className="italic text-gold-300">intention</em>
          </h2>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white dark:bg-noir-950">
        <div className="w-full max-w-sm">
          <Link to="/" className="font-cormorant font-light text-2xl tracking-[0.2em] text-noir-950 dark:text-white block text-center mb-10">
            MAISON NOIR
          </Link>

          <h1 className="font-cormorant font-medium text-3xl text-noir-950 dark:text-white text-center mb-2">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="font-dm text-sm text-noir-400 text-center mb-8">
            {mode === 'login' ? 'Sign in to access your account' : 'Join the Maison Noir family'}
          </p>

          {/* Mode toggle */}
          <div className="flex border border-noir-200 dark:border-noir-700 mb-8">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-3 font-montserrat text-xs tracking-[0.2em] uppercase transition-all duration-200 ${
                mode === 'login' ? 'bg-noir-950 dark:bg-white text-white dark:text-noir-950' : 'text-noir-500 hover:text-noir-900 dark:hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode('signup')}
              className={`flex-1 py-3 font-montserrat text-xs tracking-[0.2em] uppercase transition-all duration-200 ${
                mode === 'signup' ? 'bg-noir-950 dark:bg-white text-white dark:text-noir-950' : 'text-noir-500 hover:text-noir-900 dark:hover:text-white'
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">
                  Full Name
                </label>
                <input
                  className="input-luxury"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alexandre Beaumont"
                  required
                />
              </div>
            )}

            <div>
              <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">
                Email Address
              </label>
              <input
                className="input-luxury"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  className="input-luxury pr-10"
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-noir-400 hover:text-noir-700"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <div>
                <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">
                  Confirm Password
                </label>
                <input
                  className="input-luxury"
                  type="password"
                  value={form.confirmPassword}
                  onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  placeholder="••••••••"
                  required
                />
              </div>
            )}

            {mode === 'login' && (
              <div className="text-right">
                <button type="button" className="font-dm text-xs text-gold-500 hover:text-gold-600 transition-colors">
                  Forgot password?
                </button>
              </div>
            )}

            <button type="submit" className="btn-primary w-full justify-center py-4 mt-6 flex items-center gap-2">
              {mode === 'login' ? 'Sign In' : 'Create Account'}
              <ArrowRight size={14} />
            </button>
          </form>

          <div className="mt-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-noir-200 dark:bg-noir-700" />
              <span className="font-dm text-xs text-noir-400">or continue with</span>
              <div className="flex-1 h-px bg-noir-200 dark:bg-noir-700" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['Google', 'Apple'].map((provider) => (
                <button
                  key={provider}
                  className="flex items-center justify-center gap-2 py-3 border border-noir-200 dark:border-noir-700 font-dm text-sm text-noir-700 dark:text-noir-300 hover:border-noir-400 dark:hover:border-noir-500 transition-colors"
                >
                  {provider}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
