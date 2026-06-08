import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, Truck, Check, ChevronRight, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AnimatedDiv } from '../components/ui/AnimatedSection';

const steps = ['Shipping', 'Payment', 'Review'];

export function CheckoutPage() {
  const { state, dispatch, cartTotal, showToast } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'United States',
  });
  const [payment, setPayment] = useState({
    cardNumber: '', cardHolder: '', expiry: '', cvv: '',
  });
  const [shippingMethod, setShippingMethod] = useState('standard');

  const shippingCost = cartTotal > 300 ? 0 : shippingMethod === 'express' ? 45 : 25;
  const total = cartTotal + shippingCost;

  const handlePlaceOrder = () => {
    dispatch({ type: 'CLEAR_CART' });
    showToast('Order placed successfully!', 'success');
    navigate('/order-tracking');
  };

  if (state.cart.length === 0) {
    return (
      <div className="pt-40 pb-16 min-h-screen text-center">
        <h1 className="font-cormorant text-3xl text-noir-900 dark:text-white mb-4">Your cart is empty</h1>
        <Link to="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <AnimatedDiv className="text-center mb-10">
          <Link to="/" className="font-cormorant font-light text-3xl tracking-[0.2em] text-noir-950 dark:text-white block mb-8">
            MAISON NOIR
          </Link>

          {/* Step indicator */}
          <div className="flex items-center justify-center gap-0">
            {steps.map((s, i) => (
              <React.Fragment key={s}>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-montserrat text-xs font-medium transition-all duration-300 ${
                    i < step ? 'bg-gold-500 text-noir-950'
                    : i === step ? 'bg-noir-950 dark:bg-white text-white dark:text-noir-950'
                    : 'bg-noir-100 dark:bg-noir-800 text-noir-400'
                  }`}>
                    {i < step ? <Check size={14} /> : i + 1}
                  </div>
                  <span className={`font-montserrat text-[10px] tracking-[0.2em] uppercase ${
                    i === step ? 'text-noir-900 dark:text-white' : 'text-noir-400 dark:text-noir-500'
                  }`}>
                    {s}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`w-12 md:w-20 h-px mx-3 transition-colors duration-300 ${
                    i < step ? 'bg-gold-500' : 'bg-noir-200 dark:bg-noir-700'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </AnimatedDiv>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            {/* Step 0: Shipping */}
            {step === 0 && (
              <AnimatedDiv className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <Truck size={20} className="text-gold-500" />
                  <h2 className="font-cormorant text-2xl text-noir-950 dark:text-white">Shipping Information</h2>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">
                      First Name *
                    </label>
                    <input
                      className="input-luxury"
                      value={shipping.firstName}
                      onChange={(e) => setShipping({ ...shipping, firstName: e.target.value })}
                      placeholder="Alexandre"
                    />
                  </div>
                  <div>
                    <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">
                      Last Name *
                    </label>
                    <input
                      className="input-luxury"
                      value={shipping.lastName}
                      onChange={(e) => setShipping({ ...shipping, lastName: e.target.value })}
                      placeholder="Beaumont"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">
                      Email *
                    </label>
                    <input
                      className="input-luxury"
                      type="email"
                      value={shipping.email}
                      onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                      placeholder="alexandre@email.com"
                    />
                  </div>
                  <div>
                    <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">
                      Phone
                    </label>
                    <input
                      className="input-luxury"
                      type="tel"
                      value={shipping.phone}
                      onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">
                    Address *
                  </label>
                  <input
                    className="input-luxury"
                    value={shipping.address}
                    onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                    placeholder="123 Luxury Avenue, Apt 4"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">City *</label>
                    <input className="input-luxury" value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })} placeholder="New York" />
                  </div>
                  <div>
                    <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">State</label>
                    <input className="input-luxury" value={shipping.state} onChange={(e) => setShipping({ ...shipping, state: e.target.value })} placeholder="NY" />
                  </div>
                  <div>
                    <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">ZIP *</label>
                    <input className="input-luxury" value={shipping.zip} onChange={(e) => setShipping({ ...shipping, zip: e.target.value })} placeholder="10001" />
                  </div>
                </div>

                {/* Shipping method */}
                <div className="mt-6">
                  <h3 className="font-montserrat text-xs tracking-[0.2em] uppercase text-noir-700 dark:text-noir-300 mb-4">
                    Shipping Method
                  </h3>
                  <div className="space-y-3">
                    {[
                      { value: 'standard', label: 'Standard Shipping', sub: '5-7 business days', price: cartTotal > 300 ? 'Free' : '$25' },
                      { value: 'express', label: 'Express Shipping', sub: '2-3 business days', price: '$45' },
                      { value: 'overnight', label: 'Overnight Delivery', sub: 'Next business day', price: '$75' },
                    ].map((method) => (
                      <label
                        key={method.value}
                        className={`flex items-center justify-between p-4 border cursor-pointer transition-all duration-200 ${
                          shippingMethod === method.value
                            ? 'border-gold-500 bg-gold-50 dark:bg-gold-900/10'
                            : 'border-noir-200 dark:border-noir-700 hover:border-noir-400'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            shippingMethod === method.value ? 'border-gold-500' : 'border-noir-300 dark:border-noir-600'
                          }`}>
                            {shippingMethod === method.value && (
                              <div className="w-2 h-2 rounded-full bg-gold-500" />
                            )}
                          </div>
                          <input type="radio" className="sr-only" value={method.value} checked={shippingMethod === method.value} onChange={(e) => setShippingMethod(e.target.value)} />
                          <div>
                            <p className="font-dm text-sm text-noir-900 dark:text-white font-medium">{method.label}</p>
                            <p className="font-dm text-xs text-noir-400">{method.sub}</p>
                          </div>
                        </div>
                        <span className="font-cormorant font-semibold text-lg text-noir-950 dark:text-white">{method.price}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setStep(1)}
                  className="btn-primary w-full justify-center py-4 mt-4 flex items-center gap-2"
                >
                  Continue to Payment <ChevronRight size={16} />
                </button>
              </AnimatedDiv>
            )}

            {/* Step 1: Payment */}
            {step === 1 && (
              <AnimatedDiv className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard size={20} className="text-gold-500" />
                  <h2 className="font-cormorant text-2xl text-noir-950 dark:text-white">Payment Information</h2>
                </div>

                <div className="p-4 bg-noir-50 dark:bg-noir-900 flex items-center gap-2 border border-green-200 dark:border-green-900">
                  <Lock size={14} className="text-green-500" />
                  <span className="font-dm text-xs text-green-600 dark:text-green-400">
                    Your payment information is encrypted and secure
                  </span>
                </div>

                <div>
                  <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">
                    Card Number *
                  </label>
                  <input
                    className="input-luxury"
                    value={payment.cardNumber}
                    onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })}
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                  />
                </div>

                <div>
                  <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">
                    Cardholder Name *
                  </label>
                  <input
                    className="input-luxury"
                    value={payment.cardHolder}
                    onChange={(e) => setPayment({ ...payment, cardHolder: e.target.value })}
                    placeholder="Alexandre Beaumont"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">
                      Expiry Date *
                    </label>
                    <input
                      className="input-luxury"
                      value={payment.expiry}
                      onChange={(e) => setPayment({ ...payment, expiry: e.target.value })}
                      placeholder="MM / YY"
                      maxLength={7}
                    />
                  </div>
                  <div>
                    <label className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-noir-500 dark:text-noir-400 block mb-2">
                      CVV *
                    </label>
                    <input
                      className="input-luxury"
                      value={payment.cvv}
                      onChange={(e) => setPayment({ ...payment, cvv: e.target.value })}
                      placeholder="•••"
                      maxLength={4}
                      type="password"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button onClick={() => setStep(0)} className="btn-outline flex-1">Back</button>
                  <button onClick={() => setStep(2)} className="btn-primary flex-1 justify-center flex items-center gap-2">
                    Review Order <ChevronRight size={16} />
                  </button>
                </div>
              </AnimatedDiv>
            )}

            {/* Step 2: Review */}
            {step === 2 && (
              <AnimatedDiv className="space-y-6">
                <h2 className="font-cormorant text-2xl text-noir-950 dark:text-white mb-6">Review Your Order</h2>

                {state.cart.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className="flex gap-4 pb-4 border-b border-noir-100 dark:border-noir-800">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-16 h-20 object-cover flex-shrink-0" />
                    <div className="flex-1">
                      <h4 className="font-cormorant font-medium text-noir-900 dark:text-white">{item.product.name}</h4>
                      <p className="font-dm text-xs text-noir-400 mt-0.5">Size: {item.size} · Qty: {item.quantity}</p>
                    </div>
                    <span className="font-cormorant font-semibold text-noir-950 dark:text-white">
                      ${(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}

                <div className="flex gap-3 pt-4">
                  <button onClick={() => setStep(1)} className="btn-outline flex-1">Back</button>
                  <button onClick={handlePlaceOrder} className="btn-gold flex-1 justify-center flex items-center gap-2">
                    <Check size={16} /> Place Order
                  </button>
                </div>
              </AnimatedDiv>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <AnimatedDiv animation="slideInRight" className="lg:col-span-1">
            <div className="bg-noir-50 dark:bg-noir-900 p-6 sticky top-28">
              <h3 className="font-cormorant font-medium text-xl text-noir-950 dark:text-white mb-4">
                Order Summary
              </h3>
              <div className="space-y-3 pb-4 border-b border-noir-200 dark:border-noir-700">
                {state.cart.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className="flex items-center gap-3">
                    <div className="relative flex-shrink-0">
                      <img src={item.product.images[0]} alt="" className="w-12 h-14 object-cover" />
                      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-noir-950 dark:bg-white text-white dark:text-noir-950 text-[9px] font-bold rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-dm text-xs text-noir-700 dark:text-noir-300 truncate">{item.product.name}</p>
                      <p className="font-dm text-[10px] text-noir-400">{item.size}</p>
                    </div>
                    <span className="font-dm text-sm text-noir-900 dark:text-white">${(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 py-4 border-b border-noir-200 dark:border-noir-700">
                <div className="flex justify-between text-sm font-dm text-noir-600 dark:text-noir-400">
                  <span>Subtotal</span><span>${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-dm text-noir-600 dark:text-noir-400">
                  <span>Shipping</span><span>{shippingCost === 0 ? 'Free' : `$${shippingCost}`}</span>
                </div>
              </div>
              <div className="flex justify-between py-4">
                <span className="font-montserrat text-sm tracking-[0.1em] uppercase font-medium text-noir-900 dark:text-white">Total</span>
                <span className="font-cormorant font-semibold text-2xl text-noir-950 dark:text-white">${total.toLocaleString()}</span>
              </div>
            </div>
          </AnimatedDiv>
        </div>
      </div>
    </div>
  );
}
