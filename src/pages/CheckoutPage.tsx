import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, CreditCard, ShieldCheck, Smartphone, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { OrderDemoRecord } from '../types';
import { cn, formatPrice } from '../utils/format';

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal, placeDemoOrder } = useStore();
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card-demo' | 'upi-demo' | 'cod-demo'>(
    'card-demo',
  );
  const [confirmedOrder, setConfirmedOrder] = useState<OrderDemoRecord | null>(null);

  const shipping = cartSubtotal >= 250 || cartSubtotal === 0 ? 0 : 15;
  const total = cartSubtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const items = cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          image: product.images[0],
          size: item.size,
          color: item.color,
          quantity: item.quantity,
          unitPrice: product.price,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const record = placeDemoOrder({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      shippingAddress: `${street.trim()}, ${city.trim()}, ${postalCode.trim()}, ${country.trim()} (${phone.trim()})`,
      paymentMethod,
      items,
      subtotal: cartSubtotal,
      shipping,
      total,
    });

    setConfirmedOrder(record);
  };

  if (confirmedOrder) {
    return (
      <div className="bg-ivory min-h-screen py-14 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-champagne/40 rounded-2xl p-8 sm:p-10 shadow-card space-y-6 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-obsidian text-champagne flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-champagne-muted font-medium">
                Demo Order Recorded Locally
              </p>
              <h1 className="font-display text-4xl text-obsidian mt-1">Thank You, {confirmedOrder.customerName}</h1>
              <p className="text-xs text-charcoal/70 mt-2">
                Reference: <strong className="font-mono">{confirmedOrder.orderNumber}</strong>
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-xs text-amber-950 text-left flex gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
              <p>
                <strong>Demonstration Notice:</strong> No real payment was charged and no live
                order has been dispatched. This record exists only inside your local browser
                storage.
              </p>
            </div>

            <div className="text-left border-t border-stonebg pt-5 space-y-3">
              {confirmedOrder.items.map((item, idx) => (
                <div key={`${item.productId}-${idx}`} className="flex items-center justify-between text-sm">
                  <span className="text-charcoal">
                    {item.name} × {item.quantity}{' '}
                    <span className="text-xs text-charcoal/55">({item.size}, {item.color})</span>
                  </span>
                  <span className="font-medium text-obsidian">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between pt-3 border-t border-stonebg font-semibold text-base text-obsidian">
                <span>Demo Total</span>
                <span>{formatPrice(confirmedOrder.total)}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                to="/shop"
                className="bg-obsidian text-champagne px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-champagne hover:text-obsidian transition-colors"
              >
                Continue Exploring
              </Link>
              <Link
                to="/"
                className="border border-stonebg text-obsidian px-6 py-3 text-xs uppercase tracking-[0.2em] hover:border-obsidian transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.28em] text-forest font-mono font-bold">
            JICO SHOES · Interactive Walkthrough
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-burgundy">Checkout Demonstration</h1>
          <div className="bg-forest text-cream border border-sage/30 rounded-lg px-4 py-3 text-xs flex items-start gap-2.5 max-w-3xl">
            <AlertTriangle className="w-4 h-4 text-champagne-light shrink-0 mt-0.5" />
            <p className="text-cream/90">
              This is a <strong className="text-champagne-light">non-transactional demo checkout</strong>.
              No card numbers are collected, no real payments are processed, and no real orders are
              sent. Payment provider integration (e.g., Stripe / Razorpay) can be wired into this
              step later.
            </p>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white border border-stonebg rounded-2xl p-12 text-center space-y-4">
            <p className="font-display text-3xl text-obsidian">Your bag is empty</p>
            <p className="text-sm text-charcoal/65">
              Add at least one sample style to preview the demo checkout experience.
            </p>
            <Link
              to="/shop"
              className="inline-block bg-obsidian text-champagne px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold"
            >
              Shop Sample Collection
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              {/* Customer Details */}
              <div className="bg-white border border-stonebg rounded-2xl p-6 sm:p-7 space-y-4">
                <h2 className="font-display text-2xl text-obsidian">1. Customer Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70 block">
                      Full Name *
                    </label>
                    <input
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full border border-stonebg bg-ivory/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-champagne"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70 block">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full border border-stonebg bg-ivory/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-champagne"
                    />
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70 block">
                      Phone Number *
                    </label>
                    <input
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+00 000 000 0000"
                      className="w-full border border-stonebg bg-ivory/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-champagne"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white border border-stonebg rounded-2xl p-6 sm:p-7 space-y-4">
                <h2 className="font-display text-2xl text-obsidian">2. Shipping Address (Demo)</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70 block">
                      Street Address *
                    </label>
                    <input
                      required
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="123 Sample Avenue"
                      className="w-full border border-stonebg bg-ivory/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-champagne"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70 block">
                      City *
                    </label>
                    <input
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Mumbai"
                      className="w-full border border-stonebg bg-ivory/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-champagne"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70 block">
                      Postal Code *
                    </label>
                    <input
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="400001"
                      className="w-full border border-stonebg bg-ivory/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-champagne"
                    />
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[11px] uppercase tracking-[0.16em] text-charcoal/70 block">
                      Country *
                    </label>
                    <input
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="India"
                      className="w-full border border-stonebg bg-ivory/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-champagne"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Selection */}
              <div className="bg-white border border-stonebg rounded-2xl p-6 sm:p-7 space-y-4">
                <h2 className="font-display text-2xl text-obsidian">
                  3. Demo Payment Selection
                </h2>
                <p className="text-xs text-charcoal/65">
                  Select a simulated option below. Do <strong>not</strong> enter real financial
                  details — this flow is structured as an integration placeholder only.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'card-demo' as const, label: 'Card (Demo)', icon: CreditCard },
                    { id: 'upi-demo' as const, label: 'UPI (Demo)', icon: Smartphone },
                    { id: 'cod-demo' as const, label: 'Cash on Delivery (Demo)', icon: Truck },
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentMethod(id)}
                      className={cn(
                        'p-4 border rounded-lg text-left transition-all flex flex-col gap-2',
                        paymentMethod === id
                          ? 'bg-forest text-cream border-forest'
                          : 'bg-ivory/60 text-charcoal border-cream-dark hover:border-forest',
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-xs font-medium">{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary */}
            <aside className="lg:col-span-5">
              <div className="sticky top-24 bg-white border border-stonebg rounded-2xl p-6 sm:p-7 space-y-5">
                <h2 className="font-display text-3xl text-obsidian">Order Summary</h2>
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {cart.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    return (
                      <div key={item.key} className="flex items-center gap-3 text-xs">
                        <div className="w-14 h-12 rounded bg-ivory overflow-hidden shrink-0">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-obsidian truncate">{product.name}</p>
                          <p className="text-charcoal/60">
                            {item.color} · {item.size} × {item.quantity}
                          </p>
                        </div>
                        <span className="font-semibold text-obsidian">
                          {formatPrice(product.price * item.quantity)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="border-y border-stonebg py-4 space-y-2 text-sm">
                  <div className="flex justify-between text-charcoal/75">
                    <span>Subtotal</span>
                    <span>{formatPrice(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-charcoal/75">
                    <span>Shipping (demo)</span>
                    <span>{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline">
                  <span className="text-xs uppercase tracking-[0.2em] font-semibold">
                    Demo Total
                  </span>
                  <span className="text-2xl font-semibold text-obsidian">
                    {formatPrice(total)}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-burgundy text-cream text-xs uppercase tracking-[0.22em] font-semibold hover:bg-burgundy-dark transition-colors shadow-burgundy"
                >
                  Place Demo Order
                </button>

                <p className="text-[11px] text-charcoal/55 flex items-center gap-2 justify-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-champagne-dark" />
                  Zero real billing · Local demonstration only
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
};
