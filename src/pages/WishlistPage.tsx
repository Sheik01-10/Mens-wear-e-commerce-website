import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { AnimatedDiv } from '../components/ui/AnimatedSection';

export function WishlistPage() {
  const { state, toggleWishlist, addToCart } = useStore();
  const wishlistProducts = state.wishlist
    .map((id) => getProductById(id))
    .filter(Boolean) as NonNullable<ReturnType<typeof getProductById>>[];

  if (wishlistProducts.length === 0) {
    return (
      <div className="pt-40 pb-16 min-h-screen">
        <div className="max-w-lg mx-auto px-4 text-center">
          <Heart size={64} className="mx-auto text-noir-200 dark:text-noir-700 mb-6" />
          <h1 className="font-cormorant text-4xl text-noir-900 dark:text-white mb-4">Your Wishlist is Empty</h1>
          <p className="font-dm text-sm text-noir-400 mb-8">
            Save items you love and revisit them anytime. Start exploring our exclusive collections.
          </p>
          <Link to="/shop" className="btn-primary">Explore Collections</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedDiv className="mb-10">
          <p className="section-subtitle mb-3">Saved Items</p>
          <h1 className="section-title">My Wishlist</h1>
          <p className="font-dm text-sm text-noir-400 dark:text-noir-500 mt-2">
            {wishlistProducts.length} {wishlistProducts.length === 1 ? 'item' : 'items'}
          </p>
        </AnimatedDiv>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {wishlistProducts.map((product, i) => (
            <AnimatedDiv key={product.id} delay={i * 60} animation="scaleIn">
              <div className="relative group bg-noir-50 dark:bg-noir-900">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 right-3 z-10 w-8 h-8 bg-white dark:bg-noir-800 flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-red-50"
                >
                  <X size={13} className="text-noir-600" />
                </button>

                <Link to={`/product/${product.id}`}>
                  <div className="relative overflow-hidden aspect-[3/4]">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>

                <div className="p-4">
                  <p className="font-montserrat text-[9px] tracking-[0.2em] uppercase text-gold-500 mb-1">{product.category}</p>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-cormorant font-medium text-lg text-noir-900 dark:text-white hover:text-gold-600 dark:hover:text-gold-400 transition-colors leading-tight mb-2">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center justify-between">
                    <span className="font-cormorant font-semibold text-xl text-noir-950 dark:text-white">
                      ${product.price}
                    </span>
                    <button
                      onClick={() => addToCart(product, product.sizes[0], product.colors[0])}
                      className="w-9 h-9 flex items-center justify-center bg-noir-950 dark:bg-white text-white dark:text-noir-950 hover:bg-gold-500 hover:text-noir-950 transition-colors"
                    >
                      <ShoppingBag size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </AnimatedDiv>
          ))}
        </div>
      </div>
    </div>
  );
}
