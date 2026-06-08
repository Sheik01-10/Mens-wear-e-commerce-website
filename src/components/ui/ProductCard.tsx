import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Product } from '../../data/products';

interface Props {
  product: Product;
  delay?: number;
}

export function ProductCard({ product, delay = 0 }: Props) {
  const { toggleWishlist, isInWishlist, addToCart } = useStore();
  const [imgIdx, setImgIdx] = useState(0);
  const [isAdding, setIsAdding] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product, product.sizes[0], product.colors[0]);
    setTimeout(() => setIsAdding(false), 600);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div
      className="product-card group"
      style={{ animationDelay: `${delay}ms` }}
    >
      <Link to={`/product/${product.id}`}>
        {/* Image container */}
        <div className="relative overflow-hidden aspect-[3/4] bg-noir-100 dark:bg-noir-800">
          <img
            src={product.images[imgIdx]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            onMouseEnter={() => product.images[1] && setImgIdx(1)}
            onMouseLeave={() => setImgIdx(0)}
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="px-2.5 py-1 bg-noir-950 dark:bg-white text-white dark:text-noir-950 font-montserrat text-[10px] tracking-[0.2em] uppercase">
                New
              </span>
            )}
            {discount > 0 && (
              <span className="px-2.5 py-1 bg-gold-500 text-noir-950 font-montserrat font-semibold text-[10px] tracking-[0.15em]">
                -{discount}%
              </span>
            )}
            {product.isBestSeller && !product.isNew && (
              <span className="px-2.5 py-1 bg-noir-950/80 text-white font-montserrat text-[10px] tracking-[0.15em] uppercase">
                Best Seller
              </span>
            )}
          </div>

          {/* Action buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={handleWishlist}
              className={`w-9 h-9 flex items-center justify-center bg-white dark:bg-noir-900 shadow-card transition-all duration-200 hover:scale-110 ${
                inWishlist ? 'text-red-500' : 'text-noir-600 dark:text-noir-300'
              }`}
            >
              <Heart size={15} fill={inWishlist ? 'currentColor' : 'none'} />
            </button>
            <Link
              to={`/product/${product.id}`}
              className="w-9 h-9 flex items-center justify-center bg-white dark:bg-noir-900 shadow-card text-noir-600 dark:text-noir-300 hover:text-noir-950 dark:hover:text-white transition-all duration-200 hover:scale-110"
            >
              <Eye size={15} />
            </Link>
          </div>

          {/* Add to cart overlay */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              className={`w-full py-3 flex items-center justify-center gap-2 font-montserrat text-xs tracking-[0.2em] uppercase transition-all duration-200 ${
                isAdding
                  ? 'bg-gold-500 text-noir-950'
                  : 'bg-noir-950 dark:bg-white text-white dark:text-noir-950 hover:bg-gold-500 hover:text-noir-950'
              }`}
            >
              <ShoppingBag size={14} />
              {isAdding ? 'Added!' : 'Add to Cart'}
            </button>
          </div>

          {/* Image dots */}
          {product.images.length > 1 && (
            <div className="absolute bottom-12 left-0 right-0 flex justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {product.images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.preventDefault(); setImgIdx(i); }}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                    i === imgIdx ? 'bg-white w-3' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <div className="p-4">
          <p className="font-montserrat text-[10px] tracking-[0.25em] uppercase text-gold-500 mb-1">
            {product.category}
          </p>
          <h3 className="font-cormorant font-medium text-lg text-noir-900 dark:text-white leading-tight mb-2 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors duration-200">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={10}
                  className={i < Math.floor(product.rating) ? 'text-gold-500 fill-gold-500' : 'text-noir-300 dark:text-noir-600'}
                />
              ))}
            </div>
            <span className="font-dm text-xs text-noir-400 dark:text-noir-500">({product.reviewCount})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="font-cormorant font-semibold text-xl text-noir-950 dark:text-white">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="font-dm text-sm text-noir-400 dark:text-noir-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          {/* Color swatches */}
          <div className="flex items-center gap-1.5 mt-2">
            {product.colors.slice(0, 4).map((color, i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-full border border-noir-200 dark:border-noir-700 transition-transform hover:scale-125"
                style={{ backgroundColor: color }}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="font-dm text-[10px] text-noir-400 dark:text-noir-500">+{product.colors.length - 4}</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
