import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  LogOut,
  MapPin,
  Package,
  Settings,
  Shield,
  ShoppingBag,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCartWishlist } from '../context/CartWishlistContext';
import { BRAND, formatNGN } from '../data/siteData';
import { ProductCard } from '../components/ProductCard';
import { StoredOrder } from './CheckoutPage';
import { Footer } from '../components/Footer';

type ProfileTab = 'overview' | 'orders' | 'wishlist' | 'addresses' | 'security' | 'settings';

const INPUT_CLASS =
  'mt-1.5 w-full rounded-md border border-mist bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-ink';

export function ProfilePage() {
  const { currentUser, logout, updateProfile, changePassword } = useAuth();
  const { userWishlistItems, cartItemCount } = useCartWishlist();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<ProfileTab>('overview');
  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [birthday, setBirthday] = useState(currentUser?.birthday || '');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [city, setCity] = useState(currentUser?.city || '');
  const [stateName, setStateName] = useState(currentUser?.state || '');
  const [postalCode, setPostalCode] = useState(currentUser?.postalCode || '');
  const [country, setCountry] = useState(currentUser?.country || 'Nigeria');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const userOrders = useMemo(() => {
    if (!currentUser) return [];
    try {
      const all: StoredOrder[] = JSON.parse(localStorage.getItem('tegasOrders') || '[]');
      return all.filter(
        (o) => o.userEmail?.toLowerCase() === currentUser.email.toLowerCase()
      );
    } catch {
      return [];
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <>
        <section className="mx-auto max-w-md px-4 py-20 text-center sm:px-6">
          <div className="rounded-lg border border-mist bg-white p-8">
            <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-md border border-mist bg-cloud text-ink">
              <User size={22} />
            </div>
            <h1 className="font-heading text-xl font-bold text-ink">Sign in to view profile</h1>
            <p className="mt-2 text-sm text-muted">
              Manage your personal info, saved delivery addresses, and past {BRAND.name} orders.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                to="/account/sign-in"
                className="rounded-md bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-red"
              >
                Sign In
              </Link>
              <Link
                to="/account/sign-up"
                className="rounded-md border border-mist bg-white px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
              >
                Create Account
              </Link>
            </div>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  const firstName = currentUser.fullName.split(' ')[0] || 'there';

  const handleSaveOverview = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ fullName, email, phone, birthday });
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ address, city, state: stateName, postalCode, country });
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    const res = changePassword(currentPassword, newPassword);
    if (res.success) {
      setCurrentPassword('');
      setNewPassword('');
    }
  };

  const TABS: { id: ProfileTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <User size={15} /> },
    { id: 'orders', label: 'My orders', icon: <Package size={15} /> },
    { id: 'wishlist', label: 'Wishlist', icon: <Heart size={15} /> },
    { id: 'addresses', label: 'Addresses', icon: <MapPin size={15} /> },
    { id: 'security', label: 'Security', icon: <Shield size={15} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={15} /> },
  ];

  return (
    <>
      <section className="border-b border-mist bg-white px-4 py-10 sm:px-6 sm:py-12 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-red">
            Customer Account
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Hello, {firstName}
          </h1>
          <p className="mt-1.5 text-xs text-muted sm:text-sm">{currentUser.email}</p>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-10 lg:py-12">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="rounded-lg border border-mist bg-white p-2.5">
            <nav className="space-y-1">
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full items-center gap-3 rounded-md px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-ink text-white'
                        : 'text-muted hover:bg-cloud hover:text-ink'
                    }`}
                  >
                    <span className={active ? 'text-brand-red' : ''}>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="flex w-full items-center gap-3 rounded-md px-3.5 py-2.5 text-left text-xs font-semibold text-brand-red transition-colors hover:bg-brand-red/10"
              >
                <LogOut size={15} />
                <span>Sign out</span>
              </button>
            </nav>
          </aside>

          {/* Main Tab Content */}
          <div className="min-w-0 rounded-lg border border-mist bg-white p-6 sm:p-8">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-md border border-mist bg-cloud p-4">
                    <div className="flex items-center justify-between text-xs text-muted">
                      <span>Orders placed</span>
                      <Package size={15} className="text-brand-red" />
                    </div>
                    <p className="mt-2 font-heading text-2xl font-bold tabular-nums text-ink">
                      {userOrders.length}
                    </p>
                  </div>
                  <div className="rounded-md border border-mist bg-cloud p-4">
                    <div className="flex items-center justify-between text-xs text-muted">
                      <span>Wishlist saved</span>
                      <Heart size={15} className="text-brand-red" />
                    </div>
                    <p className="mt-2 font-heading text-2xl font-bold tabular-nums text-ink">
                      {userWishlistItems.length}
                    </p>
                  </div>
                  <div className="rounded-md border border-mist bg-cloud p-4">
                    <div className="flex items-center justify-between text-xs text-muted">
                      <span>Items in cart</span>
                      <ShoppingBag size={15} className="text-ink" />
                    </div>
                    <p className="mt-2 font-heading text-2xl font-bold tabular-nums text-ink">
                      {cartItemCount}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSaveOverview} className="space-y-4">
                  <h2 className="font-heading text-base font-bold text-ink">Personal Details</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-semibold text-ink">Full Name</span>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-semibold text-ink">Email Address</span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-semibold text-ink">Phone Number</span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={BRAND.phoneDisplay}
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-semibold text-ink">Birthday</span>
                      <input
                        type="date"
                        value={birthday}
                        onChange={(e) => setBirthday(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="rounded-md bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-red"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h2 className="font-heading text-base font-bold text-ink">Order History</h2>
                {userOrders.length > 0 ? (
                  <div className="mt-5 space-y-4">
                    {userOrders.map((order) => (
                      <div
                        key={order.orderId}
                        className="rounded-md border border-mist bg-cloud p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-mist pb-3">
                          <div>
                            <p className="font-heading text-sm font-bold tabular-nums text-ink">
                              {order.orderId}
                            </p>
                            <p className="text-[11px] text-muted">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="inline-block rounded-sm bg-ink px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-white">
                              {order.status}
                            </span>
                            <p className="mt-1 font-heading text-sm font-bold tabular-nums text-ink">
                              {formatNGN(order.total)}
                            </p>
                          </div>
                        </div>
                        <div className="mt-3 space-y-2">
                          {order.items.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center justify-between gap-3 text-xs"
                            >
                              <span className="truncate text-ink">
                                {item.title} × {item.quantity}
                              </span>
                              <span className="font-heading font-semibold tabular-nums text-muted">
                                {formatNGN(item.price * item.quantity)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-muted">
                    You have not placed any orders under this account yet.
                  </p>
                )}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                <h2 className="font-heading text-base font-bold text-ink">Saved Wishlist</h2>
                {userWishlistItems.length > 0 ? (
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {userWishlistItems.map((item, idx) => (
                      <ProductCard key={item.id} product={item} index={idx} />
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-muted">No saved wishlist items yet.</p>
                )}
              </div>
            )}

            {activeTab === 'addresses' && (
              <form onSubmit={handleSaveAddress} className="space-y-4">
                <h2 className="font-heading text-base font-bold text-ink">Shipping Address</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block sm:col-span-2">
                    <span className="text-xs font-semibold text-ink">Street Address</span>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-ink">City</span>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-ink">State</span>
                    <input
                      type="text"
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-ink">Postal Code</span>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-ink">Country</span>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </label>
                </div>
                <button
                  type="submit"
                  className="rounded-md bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-red"
                >
                  Save Address
                </button>
              </form>
            )}

            {activeTab === 'security' && (
              <form onSubmit={handleUpdatePassword} className="max-w-md space-y-4">
                <h2 className="font-heading text-base font-bold text-ink">Change Password</h2>
                <label className="block">
                  <span className="text-xs font-semibold text-ink">Current Password</span>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className={INPUT_CLASS}
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-ink">New Password</span>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className={INPUT_CLASS}
                  />
                </label>
                <button
                  type="submit"
                  className="rounded-md bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-red"
                >
                  Update Password
                </button>
              </form>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-5">
                <h2 className="font-heading text-base font-bold text-ink">Account Settings</h2>
                <p className="text-sm text-muted">
                  Customer since{' '}
                  <span className="font-semibold text-ink">
                    {new Date(currentUser.createdAt).toLocaleDateString()}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="inline-flex items-center gap-2 rounded-md bg-brand-red px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-red-dark"
                >
                  <LogOut size={14} />
                  Sign out of this session
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
