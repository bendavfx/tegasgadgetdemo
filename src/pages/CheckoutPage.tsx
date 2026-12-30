import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  Phone,
  ShieldCheck,
  Store,
  Truck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCartWishlist } from '../context/CartWishlistContext';
import { useToast } from '../context/ToastContext';
import { BRAND, formatNGN } from '../data/siteData';
import { NovaLogoIcon } from '../components/NovaLogoIcon';
import { Footer } from '../components/Footer';

export interface StoredOrder {
  orderId: string;
  userEmail: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  deliveryMethod: 'standard' | 'express' | 'pickup';
  paymentMethod: 'card' | 'bank' | 'cod';
  subtotal: number;
  shippingFee: number;
  total: number;
  status: string;
  createdAt: string;
  items: {
    id: number;
    title: string;
    price: number;
    quantity: number;
    thumbnail: string;
  }[];
}

const INPUT_CLASS =
  'mt-1.5 w-full rounded-xl border border-mist bg-cloud/70 px-4 py-3 text-sm text-ink outline-none transition-all duration-200 placeholder:text-muted/70 focus:border-ink focus:bg-white focus:ring-4 focus:ring-ink/[0.06]';

export function CheckoutPage() {
  const { currentUser } = useAuth();
  const { userCartItems, cartItemCount, cartTotal, clearCart } = useCartWishlist();
  const { showToast } = useToast();

  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [city, setCity] = useState(currentUser?.city || 'Ikeja');
  const [stateName, setStateName] = useState(currentUser?.state || 'Lagos State');
  const [postalCode, setPostalCode] = useState(currentUser?.postalCode || '');
  const [country, setCountry] = useState(currentUser?.country || 'Nigeria');
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express' | 'pickup'>(
    'standard'
  );
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank' | 'cod'>('bank');
  const [placedOrder, setPlacedOrder] = useState<StoredOrder | null>(null);

  const isPickup = deliveryMethod === 'pickup';
  const shippingFee = isPickup
    ? 0
    : deliveryMethod === 'express'
    ? 5000
    : cartTotal >= 500000
    ? 0
    : 3500;
  const grandTotal = cartTotal + shippingFee;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (userCartItems.length === 0) {
      showToast({ error: true, message: 'Your cart is empty.' });
      return;
    }
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      showToast({ warning: true, message: 'Please enter your name, email, and phone number.' });
      return;
    }
    if (!isPickup && (!address.trim() || !city.trim())) {
      showToast({ warning: true, message: 'Please complete your delivery address and city.' });
      return;
    }

    const order: StoredOrder = {
      orderId: `TG-${Date.now().toString().slice(-8)}`,
      userEmail: currentUser?.email || email.trim().toLowerCase(),
      fullName: fullName.trim(),
      phone: phone.trim(),
      address: isPickup ? BRAND.address : address.trim(),
      city: isPickup ? 'Ikeja' : city.trim(),
      state: isPickup ? 'Lagos State' : stateName.trim(),
      postalCode: postalCode.trim(),
      country: country.trim() || 'Nigeria',
      deliveryMethod,
      paymentMethod,
      subtotal: cartTotal,
      shippingFee,
      total: grandTotal,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
      items: userCartItems.map((item) => ({
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
        thumbnail: item.thumbnail,
      })),
    };

    try {
      const existing: StoredOrder[] = JSON.parse(localStorage.getItem('tegasOrders') || '[]');
      localStorage.setItem('tegasOrders', JSON.stringify([order, ...existing]));
    } catch {
      localStorage.setItem('tegasOrders', JSON.stringify([order]));
    }

    setPlacedOrder(order);
    clearCart();
    showToast({
      success: true,
      title: 'Order confirmed',
      message: `Reference ${order.orderId} is now saved.`,
    });
  };

  if (placedOrder) {
    return (
      <>
        <section className="tg-hero-grid px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-mist bg-white shadow-[0_32px_70px_-24px_rgba(14,14,16,0.2)]"
          >
            {/* Dark Celebratory Header */}
            <div className="relative overflow-hidden bg-[#0E0E10] px-6 py-10 text-center text-white sm:px-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#C8102E]/30 blur-3xl"
              />
              <div className="relative flex flex-col items-center">
                <NovaLogoIcon size={54} fireworks darkBorder />
                <div className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F3D77A]">
                  <CheckCircle2 size={14} className="text-[#E31B3C]" />
                  Order Confirmed
                </div>
                <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Thank you,{' '}
                  <span className="font-classic font-bold italic text-[#E31B3C]">
                    {placedOrder.fullName.split(' ')[0]}
                  </span>
                </h1>
                <p className="mt-2 max-w-md text-xs leading-6 text-white/70 sm:text-sm">
                  Your order has been logged at {BRAND.name}. Keep your reference number handy for
                  dispatch updates or showroom pickup.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              {/* Key Details Grid */}
              <dl className="grid gap-4 rounded-2xl border border-mist bg-cloud p-5 sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                    Order Reference
                  </dt>
                  <dd className="mt-1 font-heading text-base font-extrabold tabular-nums text-ink">
                    {placedOrder.orderId}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                    Total Amount
                  </dt>
                  <dd className="mt-1 font-heading text-base font-extrabold tabular-nums text-[#C8102E]">
                    {formatNGN(placedOrder.total)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                    Fulfillment
                  </dt>
                  <dd className="mt-1 text-xs font-semibold text-ink">
                    {placedOrder.deliveryMethod === 'pickup'
                      ? 'Walk-in Pickup · Ikeja Store'
                      : placedOrder.deliveryMethod === 'express'
                      ? 'Express Priority (1–2 days)'
                      : 'Standard Delivery (3–5 days)'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
                    Payment Method
                  </dt>
                  <dd className="mt-1 text-xs font-semibold text-ink">
                    {placedOrder.paymentMethod === 'card'
                      ? 'Debit / Credit Card'
                      : placedOrder.paymentMethod === 'bank'
                      ? 'Bank Transfer'
                      : 'Pay on Delivery / Pickup'}
                  </dd>
                </div>
              </dl>

              {/* Itemized Receipt */}
              <div className="mt-6 divide-y divide-mist rounded-2xl border border-mist px-5">
                {placedOrder.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3.5 py-3.5">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-12 w-12 shrink-0 rounded-lg border border-mist bg-cloud object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-ink">{item.title}</p>
                      <p className="text-[11px] tabular-nums text-muted">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-heading text-xs font-bold tabular-nums text-ink">
                      {formatNGN(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-center text-xs text-muted">
                Need immediate dispatch confirmation? Call{' '}
                <a
                  href={BRAND.phoneHref}
                  className="font-bold tabular-nums text-ink hover:text-[#C8102E]"
                >
                  {BRAND.phoneDisplay}
                </a>
                .
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link to="/shop" className="tg-btn tg-btn-primary">
                  <span>Continue Shopping</span>
                  <span className="tg-btn-icon-chamber">
                    <ArrowRight size={14} />
                  </span>
                </Link>
                {currentUser && (
                  <Link to="/profile" className="tg-btn tg-btn-outline">
                    <span>View Orders</span>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      {/* Elevated Checkout Header */}
      <section className="tg-hero-grid border-b border-mist bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <div className="mx-auto max-w-[1380px]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Link
                to="/cart"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-[#C8102E]"
              >
                <ArrowLeft size={14} />
                Back to shopping bag
              </Link>
              <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Secure{' '}
                <span className="font-classic font-bold italic text-[#C8102E]">Checkout</span>
              </h1>
            </div>

            {/* Mobile-safe Wrapped 3-Step Tracker */}
            <div className="flex max-w-full flex-wrap items-center gap-2 text-[11px] font-semibold sm:text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-mist bg-cloud px-3 py-1.5 text-ink">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-ink text-white">
                  <Check size={10} />
                </span>
                Cart
              </span>
              <span className="h-px w-4 bg-ink/25" />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0E0E10] px-3.5 py-1.5 text-white shadow-sm">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-[#C8102E] text-[10px] font-bold">
                  2
                </span>
                Checkout
              </span>
              <span className="h-px w-4 bg-mist" />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-mist bg-white px-3 py-1.5 text-muted">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-cloud text-[10px] font-bold text-muted">
                  3
                </span>
                Confirmed
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 sm:py-12 lg:px-10">
        <div className="mx-auto max-w-[1380px]">
          {userCartItems.length === 0 ? (
            <div className="mx-auto max-w-md rounded-3xl border border-mist bg-white px-6 py-16 text-center shadow-cloud">
              <h2 className="font-heading text-2xl font-bold text-ink">Your cart is empty</h2>
              <p className="mt-2 text-sm text-muted">
                Add at least one flagship device or accessory before checking out.
              </p>
              <Link to="/shop" className="tg-btn tg-btn-primary mt-7">
                <span>Browse Catalog</span>
                <span className="tg-btn-icon-chamber">
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleSubmitOrder}
              className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.95fr)]"
            >
              {/* Left Form Steps */}
              <div className="min-w-0 space-y-6">
                {/* 01 Contact */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-2xl border border-mist bg-white p-6 shadow-cloud sm:p-7"
                >
                  <div className="flex items-center gap-3 border-b border-mist pb-4">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0E0E10] font-classic text-sm font-bold text-[#F3D77A]">
                      01
                    </span>
                    <div>
                      <h2 className="font-heading text-base font-bold text-ink">
                        Contact Details
                      </h2>
                      <p className="text-[11px] text-muted">
                        Used for dispatch alerts and order receipt.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-semibold text-ink">Full Name *</span>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Chinedu Okafor"
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-semibold text-ink">Email Address *</span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="text-xs font-semibold text-ink">Phone / WhatsApp *</span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={BRAND.phoneDisplay}
                        className={INPUT_CLASS}
                      />
                    </label>
                  </div>
                </motion.div>

                {/* 02 Fulfillment Method */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: 0.05 }}
                  className="rounded-2xl border border-mist bg-white p-6 shadow-cloud sm:p-7"
                >
                  <div className="flex items-center gap-3 border-b border-mist pb-4">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0E0E10] font-classic text-sm font-bold text-[#F3D77A]">
                      02
                    </span>
                    <div>
                      <h2 className="font-heading text-base font-bold text-ink">
                        Delivery or Store Pickup
                      </h2>
                      <p className="text-[11px] text-muted">
                        Free delivery on orders above ₦500,000 or instant Ikeja pickup.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {[
                      {
                        id: 'standard' as const,
                        title: 'Standard',
                        meta: '3–5 business days',
                        price: cartTotal >= 500000 ? 'Free' : formatNGN(3500),
                        icon: Truck,
                      },
                      {
                        id: 'express' as const,
                        title: 'Express Lagos',
                        meta: 'Same / next day',
                        price: formatNGN(5000),
                        icon: Truck,
                      },
                      {
                        id: 'pickup' as const,
                        title: 'Store Pickup',
                        meta: 'Goodness Plaza, Ikeja',
                        price: 'Free',
                        icon: Store,
                      },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      const active = deliveryMethod === opt.id;
                      return (
                        <motion.button
                          key={opt.id}
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setDeliveryMethod(opt.id)}
                          className={`relative flex flex-col justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? 'border-[#C8102E] bg-[#FFF5F6] ring-1 ring-[#C8102E]/40'
                              : 'border-mist bg-cloud/50 hover:border-ink/40 hover:bg-white'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span
                              className={`grid h-9 w-9 place-items-center rounded-xl ${
                                active ? 'bg-[#C8102E] text-white' : 'bg-white text-ink border border-mist'
                              }`}
                            >
                              <Icon size={17} />
                            </span>
                            {active && (
                              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#C8102E] text-white">
                                <Check size={11} />
                              </span>
                            )}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-ink">{opt.title}</p>
                            <p className="mt-0.5 text-[11px] text-muted">{opt.meta}</p>
                            <p className="mt-2 font-heading text-xs font-extrabold tabular-nums text-ink">
                              {opt.price}
                            </p>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    {isPickup ? (
                      <motion.div
                        key="pickup-info"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="mt-5 flex items-start gap-3 rounded-2xl border border-mist bg-cloud p-4 text-xs leading-6"
                      >
                        <MapPin size={17} className="mt-0.5 shrink-0 text-[#C8102E]" />
                        <div>
                          <p className="font-bold text-ink">{BRAND.name} Showroom</p>
                          <p className="text-muted">{BRAND.address}</p>
                          <p className="mt-1 font-medium text-ink">{BRAND.hours}</p>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="shipping-fields"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="mt-5 grid gap-4 sm:grid-cols-2"
                      >
                        <label className="block sm:col-span-2">
                          <span className="text-xs font-semibold text-ink">Street Address *</span>
                          <input
                            type="text"
                            required={!isPickup}
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="e.g. 24 Allen Avenue, Ikeja"
                            className={INPUT_CLASS}
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs font-semibold text-ink">City *</span>
                          <input
                            type="text"
                            required={!isPickup}
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Ikeja"
                            className={INPUT_CLASS}
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs font-semibold text-ink">State / Region</span>
                          <input
                            type="text"
                            value={stateName}
                            onChange={(e) => setStateName(e.target.value)}
                            placeholder="Lagos State"
                            className={INPUT_CLASS}
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs font-semibold text-ink">Postal Code</span>
                          <input
                            type="text"
                            value={postalCode}
                            onChange={(e) => setPostalCode(e.target.value)}
                            placeholder="100271"
                            className={INPUT_CLASS}
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs font-semibold text-ink">Country</span>
                          <input
                            type="text"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            placeholder="Nigeria"
                            className={INPUT_CLASS}
                          />
                        </label>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* 03 Payment Method */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="rounded-2xl border border-mist bg-white p-6 shadow-cloud sm:p-7"
                >
                  <div className="flex items-center gap-3 border-b border-mist pb-4">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0E0E10] font-classic text-sm font-bold text-[#F3D77A]">
                      03
                    </span>
                    <div>
                      <h2 className="font-heading text-base font-bold text-ink">Payment Method</h2>
                      <p className="text-[11px] text-muted">
                        Choose your preferred settlement option.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {[
                      { id: 'bank' as const, label: 'Bank Transfer', desc: 'Instant NIP confirmation', icon: Building2 },
                      { id: 'card' as const, label: 'Debit / Credit Card', desc: 'Visa, Mastercard, Verve', icon: CreditCard },
                      { id: 'cod' as const, label: 'Pay on Delivery', desc: 'Inspect before paying', icon: Banknote },
                    ].map((pm) => {
                      const Icon = pm.icon;
                      const active = paymentMethod === pm.id;
                      return (
                        <motion.button
                          key={pm.id}
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setPaymentMethod(pm.id)}
                          className={`flex flex-col gap-2.5 rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? 'border-[#C8102E] bg-[#FFF5F6] ring-1 ring-[#C8102E]/40'
                              : 'border-mist bg-cloud/50 hover:border-ink/40 hover:bg-white'
                          }`}
                        >
                          <div className="flex w-full items-center justify-between">
                            <Icon
                              size={18}
                              className={active ? 'text-[#C8102E]' : 'text-ink'}
                            />
                            {active && (
                              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#C8102E] text-white">
                                <Check size={11} />
                              </span>
                            )}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-ink">{pm.label}</p>
                            <p className="mt-0.5 text-[11px] text-muted">{pm.desc}</p>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              </div>

              {/* Sticky Obsidian Order Summary */}
              <aside className="sticky top-24 overflow-hidden rounded-3xl bg-[#0E0E10] text-white shadow-[0_30px_70px_-20px_rgba(14,14,16,0.45)]">
                <div className="h-1 w-full bg-gradient-to-r from-[#C8102E] via-[#E31B3C] to-[#D4AF37]" />
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between border-b border-white/12 pb-4">
                    <h2 className="font-heading text-base font-bold">Order Summary</h2>
                    <span className="font-classic text-sm font-bold italic text-[#F3D77A] tabular-nums">
                      {cartItemCount} {cartItemCount === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="mt-4 max-h-64 divide-y divide-white/10 overflow-y-auto pr-1">
                    {userCartItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-3.5 py-3">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white/10">
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#C8102E] px-1 text-[9px] font-bold text-white tabular-nums">
                            {item.quantity}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-bold text-white">{item.title}</p>
                          <p className="mt-0.5 text-[11px] text-white/55">{item.brand}</p>
                        </div>
                        <span className="font-heading text-xs font-bold tabular-nums text-white">
                          {formatNGN(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <dl className="mt-5 space-y-2.5 border-y border-white/12 py-4 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-white/65">Subtotal</dt>
                      <dd className="font-heading font-semibold tabular-nums text-white">
                        {formatNGN(cartTotal)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-white/65">
                        {isPickup ? 'Showroom Pickup' : 'Delivery Fee'}
                      </dt>
                      <dd className="font-heading font-semibold tabular-nums text-[#F3D77A]">
                        {shippingFee === 0 ? 'Free' : formatNGN(shippingFee)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex items-baseline justify-between">
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-white/70">
                      Total Due
                    </span>
                    <span className="font-heading text-2xl font-extrabold tabular-nums text-white sm:text-[26px]">
                      {formatNGN(grandTotal)}
                    </span>
                  </div>

                  <button type="submit" className="tg-btn tg-btn-red mt-6 w-full !min-h-[50px]">
                    <Lock size={15} />
                    <span>Place Order · {formatNGN(grandTotal)}</span>
                    <span className="tg-btn-icon-chamber">
                      <ArrowRight size={14} />
                    </span>
                  </button>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px] text-white/55">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck size={14} className="text-[#E31B3C]" />
                      Inspected stock
                    </span>
                    <a
                      href={BRAND.phoneHref}
                      className="inline-flex items-center gap-1.5 tabular-nums text-white/75 hover:text-[#F3D77A]"
                    >
                      <Phone size={12} />
                      {BRAND.phoneDisplay}
                    </a>
                  </div>
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
