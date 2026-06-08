import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { AnimatedDiv } from '../components/ui/AnimatedSection';
import { ProductCard } from '../components/ui/ProductCard';
import {
  products, categories, getFeaturedProducts, getNewArrivals, getBestSellers,
} from '../data/products';

const heroSlides = [
  {
    image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg',
    tagline: 'New Collection 2024',
    headline: 'The Art of\nRefined Dressing',
    subheadline: 'Discover our exclusive menswear collection crafted for the modern gentleman who understands that style is a language.',
    cta: 'Explore Collection',
    href: '/shop',
  },
  {
    image: 'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg',
    tagline: 'Premium Formal Wear',
    headline: 'Tailored to\nPerfection',
    subheadline: 'Hand-crafted suits and formal wear that speak of authority, elegance, and impeccable taste.',
    cta: 'Shop Formal',
    href: '/shop?category=formal',
  },
  {
    image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg',
    tagline: 'Casual Luxury',
    headline: 'Effortless\nElegance',
    subheadline: 'Premium casual wear reimagined. Comfort without compromise, style without effort.',
    cta: 'Shop Casual',
    href: '/shop?category=casual',
  },
];

const testimonials = [
  {
    name: 'Alexander Whitfield',
    role: 'Creative Director, London',
    text: "Maison Noir has completely transformed my wardrobe. The quality is unparalleled — every piece feels like it was made specifically for me. The cashmere hoodie is a masterpiece.",
    rating: 5,
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
  },
  {
    name: 'Marcus Chen',
    role: 'Investment Banker, New York',
    text: "I've worn luxury brands my entire career, but Maison Noir occupies a different category entirely. The attention to detail in their formal collection is extraordinary.",
    rating: 5,
    image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg',
  },
  {
    name: 'James Beaumont',
    role: 'Architect, Paris',
    text: "What sets Maison Noir apart is their commitment to sustainable luxury. Beautiful clothes with a conscience — that's rare and deeply appreciated.",
    rating: 5,
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg',
  },
];

const instagramPhotos = [
  'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
  'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg',
  'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg',
  'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg',
  'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg',
  'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
];

export function HomePage() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [testimonyIdx, setTestimonyIdx] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const featuredProducts = getFeaturedProducts();
  const newArrivals = getNewArrivals().slice(0, 4);
  const bestSellers = getBestSellers().slice(0, 4);

  // Auto-advance hero
  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setHeroIdx((i) => (i + 1) % heroSlides.length);
        setIsTransitioning(false);
      }, 300);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (idx: number) => {
    if (idx === heroIdx) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setHeroIdx(idx);
      setIsTransitioning(false);
    }, 300);
  };

  const slide = heroSlides[heroIdx];

  return (
    <div>
      {/* ── Hero Section ─────────────────────────────── */}
      <section className="relative h-screen min-h-[600px] overflow-hidden">
        {/* Background */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
        >
          <img
            src={slide.image}
            alt={slide.headline}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-noir-950/85 via-noir-950/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-noir-950/60 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full pt-32">
            <div className={`max-w-xl transition-all duration-700 ${isTransitioning ? 'opacity-0 translate-y-6' : 'opacity-100 translate-y-0'}`}>
              <p className="font-montserrat text-[10px] tracking-[0.5em] uppercase text-gold-400 mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-gold-400" />
                {slide.tagline}
              </p>
              <h1 className="font-cormorant font-light text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6 whitespace-pre-line">
                {slide.headline}
              </h1>
              <p className="font-dm text-sm md:text-base text-white/70 leading-relaxed mb-10 max-w-md">
                {slide.subheadline}
              </p>
              <div className="flex items-center gap-4 flex-wrap">
                <Link
                  to={slide.href}
                  className="btn-gold flex items-center gap-2 group"
                >
                  {slide.cta}
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link to="/about" className="btn-outline text-white border-white/50 hover:border-white">
                  Our Story
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3 z-10">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`h-px transition-all duration-500 ${
                i === heroIdx ? 'w-10 bg-gold-400' : 'w-5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Slide nav arrows */}
        <button
          onClick={() => goToSlide((heroIdx - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 border border-white/30 text-white/60 hover:text-white hover:border-white flex items-center justify-center transition-all duration-200 hover:bg-white/10"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => goToSlide((heroIdx + 1) % heroSlides.length)}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 border border-white/30 text-white/60 hover:text-white hover:border-white flex items-center justify-center transition-all duration-200 hover:bg-white/10"
        >
          <ChevronRight size={18} />
        </button>

        {/* Scroll hint */}
        <div className="absolute bottom-10 right-8 flex flex-col items-center gap-2 text-white/40 hidden md:flex">
          <span className="font-montserrat text-[9px] tracking-[0.4em] uppercase rotate-90 origin-center translate-y-8">
            Scroll
          </span>
          <div className="w-px h-12 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 w-full h-4 bg-white/60 animate-[slideDown_2s_ease-in-out_infinite]" />
          </div>
        </div>
      </section>

      {/* ── Brand Promise Bar ─────────────────────────── */}
      <div className="bg-noir-950 dark:bg-noir-900 py-8 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between gap-8 min-w-max mx-auto">
            {[
              { label: 'Free Shipping', sub: 'On orders over $300' },
              { label: 'Handcrafted', sub: 'Premium quality' },
              { label: 'Easy Returns', sub: '30-day free returns' },
              { label: 'Secure Payment', sub: 'SSL encrypted' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center px-6 border-r border-noir-800 last:border-0">
                <span className="font-cormorant font-medium text-base text-white">{item.label}</span>
                <span className="font-dm text-xs text-noir-400 mt-0.5">{item.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Categories Grid ──────────────────────────── */}
      <section className="py-20 md:py-28 px-4 sm:px-6 max-w-7xl mx-auto">
        <AnimatedDiv className="text-center mb-14">
          <p className="section-subtitle mb-4">Browse by Style</p>
          <h2 className="section-title">Shop by Category</h2>
        </AnimatedDiv>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {categories.slice(0, 8).map((cat, i) => (
            <AnimatedDiv key={cat.id} delay={i * 60} animation="scaleIn">
              <Link
                to={`/shop?category=${cat.slug}`}
                className="relative overflow-hidden aspect-square group block"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir-950/80 via-noir-950/20 to-transparent group-hover:from-noir-950/90 transition-all duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-cormorant font-medium text-lg md:text-xl text-white leading-tight group-hover:text-gold-300 transition-colors duration-300">
                    {cat.name}
                  </h3>
                  <p className="font-montserrat text-[9px] tracking-[0.2em] uppercase text-white/50 mt-0.5">
                    {cat.count} styles
                  </p>
                </div>
                <div className="absolute top-3 right-3 w-7 h-7 bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <ArrowRight size={12} className="text-white" />
                </div>
              </Link>
            </AnimatedDiv>
          ))}
        </div>
      </section>

      {/* ── Featured Collection ──────────────────────── */}
      <section className="py-20 md:py-28 bg-noir-50 dark:bg-noir-900">
        <div className="px-4 sm:px-6 max-w-7xl mx-auto">
          <AnimatedDiv className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <p className="section-subtitle mb-4">Curated Selection</p>
              <h2 className="section-title">Featured Collection</h2>
            </div>
            <Link
              to="/shop?filter=featured"
              className="flex items-center gap-2 font-montserrat text-xs tracking-[0.2em] uppercase text-noir-600 dark:text-noir-300 hover:text-gold-500 transition-colors group"
            >
              View All <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </AnimatedDiv>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.slice(0, 4).map((product, i) => (
              <AnimatedDiv key={product.id} delay={i * 80} animation="fadeInUp">
                <ProductCard product={product} />
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── Split Banner ─────────────────────────────── */}
      <section className="py-20 md:py-28 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {[
            {
              image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg',
              tag: 'New Season',
              title: 'The Formal\nCollection',
              href: '/shop?category=formal',
              cta: 'Explore',
            },
            {
              image: 'https://images.pexels.com/photos/5591581/pexels-photo-5591581.jpeg',
              tag: 'Everyday Luxury',
              title: 'Premium\nCasualwear',
              href: '/shop?category=casual',
              cta: 'Discover',
            },
          ].map((banner, i) => (
            <AnimatedDiv key={i} animation={i === 0 ? 'slideInLeft' : 'slideInRight'} delay={i * 100}>
              <Link
                to={banner.href}
                className="relative overflow-hidden aspect-[4/5] md:aspect-[3/4] group block"
              >
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir-950/75 via-noir-950/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="font-montserrat text-[9px] tracking-[0.4em] uppercase text-gold-300 mb-2">{banner.tag}</p>
                  <h3 className="font-cormorant font-light text-3xl md:text-4xl text-white whitespace-pre-line leading-tight mb-4">
                    {banner.title}
                  </h3>
                  <span className="inline-flex items-center gap-2 font-montserrat text-xs tracking-[0.25em] uppercase text-white border-b border-white/40 pb-0.5 group-hover:border-gold-400 group-hover:text-gold-300 transition-all duration-300">
                    {banner.cta} <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            </AnimatedDiv>
          ))}
        </div>
      </section>

      {/* ── New Arrivals ─────────────────────────────── */}
      <section className="py-20 md:py-28 bg-noir-950 text-white">
        <div className="px-4 sm:px-6 max-w-7xl mx-auto">
          <AnimatedDiv className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <p className="font-montserrat text-xs tracking-[0.3em] uppercase text-gold-500 mb-4">Just Landed</p>
              <h2 className="font-cormorant font-light text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/shop?filter=new"
              className="flex items-center gap-2 font-montserrat text-xs tracking-[0.2em] uppercase text-noir-400 hover:text-gold-400 transition-colors group"
            >
              View All <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </AnimatedDiv>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {newArrivals.map((product, i) => (
              <AnimatedDiv key={product.id} delay={i * 80} animation="fadeInUp">
                <div className="bg-noir-900">
                  <ProductCard product={product} />
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── Best Sellers ─────────────────────────────── */}
      <section className="py-20 md:py-28 px-4 sm:px-6 max-w-7xl mx-auto">
        <AnimatedDiv className="flex items-end justify-between mb-14 flex-wrap gap-4">
          <div>
            <p className="section-subtitle mb-4">Community Favorites</p>
            <h2 className="section-title">Best Sellers</h2>
          </div>
          <Link to="/shop?filter=bestsellers" className="flex items-center gap-2 font-montserrat text-xs tracking-[0.2em] uppercase text-noir-600 dark:text-noir-300 hover:text-gold-500 transition-colors group">
            View All <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </AnimatedDiv>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {bestSellers.map((product, i) => (
            <AnimatedDiv key={product.id} delay={i * 80} animation="fadeInUp">
              <ProductCard product={product} />
            </AnimatedDiv>
          ))}
        </div>
      </section>

      {/* ── Full-width CTA Banner ─────────────────────── */}
      <section className="relative overflow-hidden h-96 md:h-[480px]">
        <img
          src="https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg"
          alt="Seasonal Collection"
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-noir-950/60" />
        <AnimatedDiv className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="font-montserrat text-[10px] tracking-[0.5em] uppercase text-gold-400 mb-4">
            — Seasonal Offer —
          </p>
          <h2 className="font-cormorant font-light text-4xl md:text-6xl text-white mb-4 leading-tight">
            Up to 40% Off<br />
            <em className="italic text-gold-300">Select Styles</em>
          </h2>
          <p className="font-dm text-sm text-white/70 mb-8 max-w-md">
            Limited time. Exclusive savings on our curated selection of premium menswear.
          </p>
          <Link to="/shop?filter=sale" className="btn-gold">
            Shop the Sale
          </Link>
        </AnimatedDiv>
      </section>

      {/* ── Testimonials ─────────────────────────────── */}
      <section className="py-20 md:py-28 bg-noir-50 dark:bg-noir-900">
        <div className="px-4 sm:px-6 max-w-4xl mx-auto">
          <AnimatedDiv className="text-center mb-14">
            <p className="section-subtitle mb-4">What They Say</p>
            <h2 className="section-title">Client Stories</h2>
          </AnimatedDiv>

          <AnimatedDiv className="relative">
            <div className="text-center px-4 md:px-12">
              <Quote size={40} className="text-gold-400/30 mx-auto mb-6" />
              <p className="font-cormorant font-light text-xl md:text-2xl lg:text-3xl text-noir-800 dark:text-white leading-relaxed italic mb-8">
                "{testimonials[testimonyIdx].text}"
              </p>
              <div className="flex items-center justify-center gap-1 mb-4">
                {[...Array(testimonials[testimonyIdx].rating)].map((_, i) => (
                  <Star key={i} size={14} className="text-gold-500 fill-gold-500" />
                ))}
              </div>
              <div className="flex items-center justify-center gap-4">
                <img
                  src={testimonials[testimonyIdx].image}
                  alt={testimonials[testimonyIdx].name}
                  className="w-12 h-12 rounded-full object-cover"
                  loading="lazy"
                />
                <div className="text-left">
                  <p className="font-montserrat font-medium text-sm text-noir-900 dark:text-white">
                    {testimonials[testimonyIdx].name}
                  </p>
                  <p className="font-dm text-xs text-noir-400">
                    {testimonials[testimonyIdx].role}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-3 mt-10">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestimonyIdx(i)}
                  className={`transition-all duration-300 h-px ${
                    i === testimonyIdx ? 'w-10 bg-gold-500' : 'w-5 bg-noir-300 dark:bg-noir-600'
                  }`}
                />
              ))}
            </div>
          </AnimatedDiv>
        </div>
      </section>

      {/* ── Instagram Gallery ────────────────────────── */}
      <section className="py-20 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <AnimatedDiv className="text-center mb-12">
          <p className="section-subtitle mb-4">@maisonnoir</p>
          <h2 className="section-title">Follow Our Journey</h2>
        </AnimatedDiv>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {instagramPhotos.map((photo, i) => (
            <AnimatedDiv key={i} delay={i * 50} animation="scaleIn">
              <div className="relative aspect-square overflow-hidden group cursor-pointer">
                <img
                  src={photo}
                  alt={`Instagram ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-noir-950/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Play size={20} className="text-white fill-white" />
                </div>
              </div>
            </AnimatedDiv>
          ))}
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────── */}
      <section className="py-16 bg-noir-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '50K+', label: 'Happy Clients' },
              { number: '200+', label: 'Premium Styles' },
              { number: '15+', label: 'Years of Craftsmanship' },
              { number: '30+', label: 'Countries Delivered' },
            ].map((stat, i) => (
              <AnimatedDiv key={i} delay={i * 100} className="text-center">
                <div className="font-cormorant font-light text-4xl md:text-5xl text-gold-400 mb-2">
                  {stat.number}
                </div>
                <div className="font-montserrat text-[10px] tracking-[0.25em] uppercase text-noir-400">
                  {stat.label}
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
