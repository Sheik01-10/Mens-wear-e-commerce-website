import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AnimatedDiv } from '../components/ui/AnimatedSection';

export function CartPage() {
  const { state, dispatch, cartTotal, cartCount, removeFromCart, showToast } = useStore();
  const [promoCode, setPromoCode] = React.useState('');
  const [promoApplied, setPromoApplied] = React.useState(false);

  const shipping = cartTotal > 300 ? 0 : 25;
  const discount = promoApplied ? Math.round(cartTotal * 0.1) : 0;
  const total = cartTotal + shipping - discount;

  const handlePromo = () => {
    if (promoCode.toLowerCase() === 'noir10') {
      setPromoApplied(true);
      showToast('Promo code applied! 10% off', 'success');
    } else {
      showToast('Invalid promo code', 'error');
    }
  };

  if (state.cart.length === 0) {
    return (
      <div className="pt-40 pb-16 min-h-screen">
        <div className="max-w-lg mx-auto px-4 text-center">
          <ShoppingBag size={64} className="mx-auto text-noir-200 dark:text-noir-700 mb-6" />
          <h1 className="font-cormorant text-4xl text-noir-900 dark:text-white mb-4">Your Cart is Empty</h1>
          <p className="font-dm text-sm text-noir-400 mb-8">
            Looks like you haven't added anything to your cart yet. Explore our collection to find your perfect piece.
          </p>
          <Link to="/shop" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedDiv className="mb-10">
          <p className="section-subtitle mb-3">Review Your Selection</p>
          <h1 className="section-title">Shopping Cart</h1>
          <p className="font-dm text-sm text-noir-400 dark:text-noir-500 mt-2">
            {cartCount} {cartCount === 1 ? 'item' : 'items'}
          </p>
        </AnimatedDiv>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {state.cart.map((item, i) => (
              <AnimatedDiv key={`${item.product.id}-${item.size}-${item.color}`} delay={i * 60}>
                <div className="flex gap-4 p-4 bg-noir-50 dark:bg-noir-900 group">
                  <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-24 h-32 md:w-28 md:h-36 object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-montserrat text-[9px] tracking-[0.2em] uppercase text-gold-500 mb-1">
                          {item.product.category}
                        </p>
                        <Link to={`/product/${item.product.id}`}>
                          <h3 className="font-cormorant font-medium text-lg text-noir-900 dark:text-white hover:text-gold-600 dark:hover:text-gold-400 transition-colors leading-tight">
                            {item.product.name}
                          </h3>
                        </Link>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                        className="text-noir-400 hover:text-red-500 transition-colors flex-shrink-0 opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="flex items-center gap-4 mt-2 mb-3">
                      <span className="font-dm text-xs text-noir-500 dark:text-noir-400">
                        Size: <span className="text-noir-700 dark:text-noir-300 font-medium">{item.size}</span>
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="font-dm text-xs text-noir-500 dark:text-noir-400">Color:</span>
                        <div className="w-4 h-4 rounded-full border border-noir-200 dark:border-noir-600" style={{ backgroundColor: item.color }} />
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center border border-noir-200 dark:border-noir-700">
                        <button
                          onClick={() => {
                            if (item.quantity <= 1) {
                              removeFromCart(item.product.id, item.size, item.color);
                            } else {
                              dispatch({
                                type: 'UPDATE_QUANTITY',
                                payload: { productId: item.product.id, size: item.size, color: item.color, quantity: item.quantity - 1 },
                              });
                            }
                          }}
                          className="w-8 h-8 flex items-center justify-center text-noir-500 hover:text-noir-900 dark:hover:text-white transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center font-dm text-sm text-noir-900 dark:text-white">{item.quantity}</span>
                        <button
                          onClick={() =>
                            dispatch({
                              type: 'UPDATE_QUANTITY',
                              payload: { productId: item.product.id, size: item.size, color: item.color, quantity: item.quantity + 1 },
                            })
                          }
                          className="w-8 h-8 flex items-center justify-center text-noir-500 hover:text-noir-900 dark:hover:text-white transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="font-cormorant font-semibold text-xl text-noir-950 dark:text-white">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </AnimatedDiv>
            ))}

            <div className="pt-4">
              <Link to="/shop" className="inline-flex items-center gap-2 font-montserrat text-xs tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 hover:text-gold-500 transition-colors">
                <ArrowRight size={12} className="rotate-180" />
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <AnimatedDiv animation="slideInRight" className="lg:col-span-1">
            <div className="bg-noir-50 dark:bg-noir-900 p-6 sticky top-28">
              <h2 className="font-cormorant font-medium text-2xl text-noir-950 dark:text-white mb-6">
                Order Summary
              </h2>

              {/* Promo code */}
              <div className="mb-6">
                <div className="flex gap-0">
                  <div className="flex items-center flex-1 border border-noir-200 dark:border-noir-700 px-3">
                    <Tag size={13} className="text-noir-400 mr-2 flex-shrink-0" />
                    <input
                      type="text"
                      placeholder="Promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      disabled={promoApplied}
                      className="flex-1 py-2.5 bg-transparent font-dm text-sm text-noir-900 dark:text-white focus:outline-none placeholder:text-noir-400"
                    />
                  </div>
                  <button
                    onClick={handlePromo}
                    disabled={promoApplied || !promoCode}
                    className="px-4 py-2.5 bg-noir-950 dark:bg-white text-white dark:text-noir-950 font-montserrat text-xs tracking-[0.15em] uppercase disabled:opacity-50 hover:bg-gold-500 hover:text-noir-950 transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <p className="font-dm text-xs text-green-500 mt-1.5">NOIR10 applied — 10% off!</p>
                )}
                <p className="font-dm text-[10px] text-noir-400 mt-1">Try: NOIR10</p>
              </div>

              <div className="space-y-3 pb-4 border-b border-noir-200 dark:border-noir-800">
                <div className="flex justify-between">
                  <span className="font-dm text-sm text-noir-600 dark:text-noir-400">Subtotal</span>
                  <span className="font-dm text-sm text-noir-900 dark:text-white">${cartTotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between">
                    <span className="font-dm text-sm text-green-600">Discount (10%)</span>
                    <span className="font-dm text-sm text-green-600">-${discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="font-dm text-sm text-noir-600 dark:text-noir-400">Shipping</span>
                  <span className="font-dm text-sm text-noir-900 dark:text-white">
                    {shipping === 0 ? 'Free' : `$${shipping}`}
                  </span>
                </div>
              </div>

              <div className="flex justify-between py-4 mb-6">
                <span className="font-montserrat text-sm tracking-[0.1em] uppercase text-noir-900 dark:text-white font-medium">Total</span>
                <span className="font-cormorant font-semibold text-2xl text-noir-950 dark:text-white">
                  ${total.toLocaleString()}
                </span>
              </div>

              <Link to="/checkout" className="btn-primary w-full justify-center py-4 block text-center">
                Proceed to Checkout
              </Link>

              <p className="font-dm text-xs text-noir-400 text-center mt-4">
                Secure checkout powered by SSL encryption
              </p>
            </div>
          </AnimatedDiv>
        </div>
      </div>
    </div>
  );
}
