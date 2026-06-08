import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart, ShoppingBag, Share2, ChevronLeft, ChevronRight,
  Star, Truck, RotateCcw, Shield, ChevronDown, Minus, Plus,
} from 'lucide-react';
import { ProductCard } from '../components/ui/ProductCard';
import { AnimatedDiv } from '../components/ui/AnimatedSection';
import { useStore } from '../context/StoreContext';
import { getProductById, getRelatedProducts } from '../data/products';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  const { addToCart, toggleWishlist, isInWishlist, dispatch, showToast } = useStore();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [openAccordion, setOpenAccordion] = useState<string | null>('description');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0]);
      dispatch({ type: 'ADD_RECENTLY_VIEWED', payload: product.id });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product?.id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-32">
        <div className="text-center">
          <h2 className="font-cormorant text-3xl text-noir-900 dark:text-white mb-4">Product not found</h2>
          <Link to="/shop" className="btn-primary">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const related = getRelatedProducts(product);
  const inWishlist = isInWishlist(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (!selectedSize) { showToast('Please select a size', 'error'); return; }
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const accordions = [
    {
      key: 'description',
      title: 'Description',
      content: product.description,
    },
    {
      key: 'details',
      title: 'Product Details',
      content: `Material: ${product.material}\nFit: ${product.fit}\nCategory: ${product.subcategory}`,
    },
    {
      key: 'shipping',
      title: 'Shipping & Returns',
      content: 'Free standard shipping on orders over $300. Express delivery available. Free returns within 30 days — we provide a prepaid return label.',
    },
    {
      key: 'care',
      title: 'Care Instructions',
      content: 'Dry clean recommended for formal wear. Machine wash cold on gentle cycle for casual styles. Lay flat to dry. Do not tumble dry. Iron on low heat.',
    },
  ];

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-dm text-xs text-noir-400 dark:text-noir-500 mb-8">
          <Link to="/" className="hover:text-gold-500 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-gold-500 transition-colors">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-gold-500 transition-colors capitalize">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-noir-700 dark:text-noir-300 truncate max-w-[140px]">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main image */}
            <div
              className="relative overflow-hidden aspect-[3/4] bg-noir-100 dark:bg-noir-800 cursor-zoom-in"
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
            >
              <img
                src={product.images[imgIdx]}
                alt={product.name}
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  isZoomed ? 'scale-150' : 'scale-100'
                }`}
                style={isZoomed ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : {}}
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="px-3 py-1 bg-noir-950 text-white font-montserrat text-[10px] tracking-[0.2em] uppercase">
                    New
                  </span>
                )}
                {discount > 0 && (
                  <span className="px-3 py-1 bg-gold-500 text-noir-950 font-montserrat font-semibold text-[10px]">
                    -{discount}%
                  </span>
                )}
              </div>

              {/* Nav arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setImgIdx((i) => (i - 1 + product.images.length) % product.images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 dark:bg-noir-900/80 backdrop-blur-sm flex items-center justify-center hover:bg-white dark:hover:bg-noir-800 transition-colors shadow-sm"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => setImgIdx((i) => (i + 1) % product.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 dark:bg-noir-900/80 backdrop-blur-sm flex items-center justify-center hover:bg-white dark:hover:bg-noir-800 transition-colors shadow-sm"
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto no-scrollbar">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={`flex-shrink-0 w-20 h-24 overflow-hidden border-2 transition-all duration-200 ${
                    i === imgIdx
                      ? 'border-gold-500'
                      : 'border-transparent hover:border-noir-300 dark:hover:border-noir-600'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <AnimatedDiv animation="slideInRight">
              {/* Brand & category */}
              <div className="flex items-center justify-between mb-3">
                <p className="font-montserrat text-[10px] tracking-[0.3em] uppercase text-gold-500">
                  {product.brand} — {product.category}
                </p>
                <button
                  onClick={() => showToast('Link copied!', 'info')}
                  className="text-noir-400 dark:text-noir-500 hover:text-noir-700 dark:hover:text-white transition-colors"
                >
                  <Share2 size={16} />
                </button>
              </div>

              <h1 className="font-cormorant font-medium text-3xl md:text-4xl text-noir-950 dark:text-white mb-3 leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      className={i < Math.floor(product.rating) ? 'text-gold-500 fill-gold-500' : 'text-noir-200 dark:text-noir-700'}
                    />
                  ))}
                </div>
                <span className="font-dm text-sm text-noir-500 dark:text-noir-400">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-8 pb-8 border-b border-noir-100 dark:border-noir-800">
                <span className="font-cormorant font-semibold text-3xl text-noir-950 dark:text-white">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="font-dm text-base text-noir-400 dark:text-noir-500 line-through">
                      ${product.originalPrice}
                    </span>
                    <span className="px-2 py-0.5 bg-gold-500 text-noir-950 font-montserrat font-semibold text-xs">
                      Save ${product.originalPrice - product.price}
                    </span>
                  </>
                )}
              </div>

              {/* Color selection */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-montserrat text-[11px] tracking-[0.25em] uppercase text-noir-700 dark:text-noir-300">
                    Color
                  </span>
                  <span className="font-dm text-xs text-noir-500 dark:text-noir-400">
                    {selectedColor}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border-2 transition-all duration-200 hover:scale-110 ${
                        selectedColor === color
                          ? 'border-gold-500 scale-110 shadow-gold'
                          : 'border-transparent ring-1 ring-noir-200 dark:ring-noir-700'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Size selection */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-montserrat text-[11px] tracking-[0.25em] uppercase text-noir-700 dark:text-noir-300">
                    Size
                  </span>
                  <button className="font-dm text-xs text-gold-500 underline underline-offset-2">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[3rem] px-3 py-2 font-montserrat text-[11px] tracking-[0.1em] border transition-all duration-200 ${
                        selectedSize === size
                          ? 'bg-noir-950 dark:bg-white text-white dark:text-noir-950 border-noir-950 dark:border-white'
                          : 'border-noir-200 dark:border-noir-700 text-noir-600 dark:text-noir-300 hover:border-noir-900 dark:hover:border-white hover:text-noir-950 dark:hover:text-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <span className="font-montserrat text-[11px] tracking-[0.25em] uppercase text-noir-700 dark:text-noir-300 block mb-3">
                  Quantity
                </span>
                <div className="flex items-center gap-0 w-fit border border-noir-200 dark:border-noir-700">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-noir-600 dark:text-noir-300 hover:text-noir-950 dark:hover:text-white hover:bg-noir-50 dark:hover:bg-noir-800 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-12 text-center font-dm text-sm text-noir-900 dark:text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-10 flex items-center justify-center text-noir-600 dark:text-noir-300 hover:text-noir-950 dark:hover:text-white hover:bg-noir-50 dark:hover:bg-noir-800 transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-3 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 btn-primary flex items-center justify-center gap-2 py-4"
                >
                  <ShoppingBag size={16} />
                  Add to Cart
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`w-14 h-14 flex items-center justify-center border transition-all duration-200 hover:scale-105 ${
                    inWishlist
                      ? 'bg-noir-950 dark:bg-white text-white dark:text-noir-950 border-noir-950 dark:border-white'
                      : 'border-noir-200 dark:border-noir-700 text-noir-600 dark:text-noir-300 hover:border-noir-900 dark:hover:border-white'
                  }`}
                >
                  <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Quick order */}
              <button
                onClick={() => {
                  if (!selectedSize) { showToast('Please select a size', 'error'); return; }
                  handleAddToCart();
                }}
                className="w-full btn-outline py-3.5 mb-8"
              >
                Buy Now — Express Checkout
              </button>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3 pb-8 border-b border-noir-100 dark:border-noir-800">
                {[
                  { icon: Truck, label: 'Free Shipping', sub: 'Over $300' },
                  { icon: RotateCcw, label: 'Free Returns', sub: '30 days' },
                  { icon: Shield, label: 'Authentic', sub: '100% genuine' },
                ].map(({ icon: Icon, label, sub }) => (
                  <div key={label} className="flex flex-col items-center text-center gap-1.5">
                    <Icon size={18} className="text-gold-500" />
                    <span className="font-montserrat text-[10px] tracking-[0.1em] uppercase text-noir-700 dark:text-noir-300">{label}</span>
                    <span className="font-dm text-[10px] text-noir-400">{sub}</span>
                  </div>
                ))}
              </div>

              {/* Accordion */}
              <div className="mt-6 space-y-0">
                {accordions.map((acc) => (
                  <div key={acc.key} className="border-b border-noir-100 dark:border-noir-800">
                    <button
                      onClick={() => setOpenAccordion(openAccordion === acc.key ? null : acc.key)}
                      className="w-full flex items-center justify-between py-4 font-montserrat text-xs tracking-[0.2em] uppercase text-noir-800 dark:text-white hover:text-noir-950 transition-colors"
                    >
                      {acc.title}
                      <ChevronDown
                        size={14}
                        className={`text-noir-400 transition-transform duration-300 ${
                          openAccordion === acc.key ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        openAccordion === acc.key ? 'max-h-60' : 'max-h-0'
                      }`}
                    >
                      <p className="pb-4 font-dm text-sm text-noir-600 dark:text-noir-400 leading-relaxed whitespace-pre-line">
                        {acc.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedDiv>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-24">
            <AnimatedDiv className="mb-10">
              <p className="section-subtitle mb-3">You May Also Like</p>
              <h2 className="section-title">Related Products</h2>
            </AnimatedDiv>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p, i) => (
                <AnimatedDiv key={p.id} delay={i * 80}>
                  <ProductCard product={p} />
                </AnimatedDiv>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
