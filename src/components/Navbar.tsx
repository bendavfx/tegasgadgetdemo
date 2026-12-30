import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  Headphones,
  Heart,
  Home,
  Laptop,
  LayoutGrid,
  LogIn,
  LogOut,
  Mail,
  Package,
  Search,
  ShoppingBag,
  Smartphone,
  Tablet,
  User,
  Watch,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCartWishlist } from '../context/CartWishlistContext';
import { SearchModal } from './SearchModal';
import { NovaLogoIcon } from './NovaLogoIcon';
import { BRAND } from '../data/siteData';

interface NavMenuItem {
  name: string;
  link: string;
  index: string;
  icon: React.ReactNode;
  subMenu?: {
    name: string;
    category: string;
    link: string;
    icon: React.ReactNode;
  }[];
}

const NAV_ITEMS: NavMenuItem[] = [
  { name: 'Home', link: '/', index: '01', icon: <Home size={18} /> },
  { name: 'Shop', link: '/shop', index: '02', icon: <ShoppingBag size={18} /> },
  {
    name: 'Categories',
    link: '/shop/categories',
    index: '03',
    icon: <LayoutGrid size={18} />,
    subMenu: [
      {
        name: 'Smartphones',
        category: 'smartphones',
        link: '/shop/categories/smartphones',
        icon: <Smartphone size={18} />,
      },
      {
        name: 'Laptops',
        category: 'laptops',
        link: '/shop/categories/laptops',
        icon: <Laptop size={18} />,
      },
      {
        name: 'Tablets',
        category: 'tablets',
        link: '/shop/categories/tablets',
        icon: <Tablet size={18} />,
      },
      {
        name: 'Mobile Accessories',
        category: 'mobile-accessories',
        link: '/shop/categories/mobile-accessories',
        icon: <Headphones size={18} />,
      },
      {
        name: "Men's Watches",
        category: 'mens-watches',
        link: '/shop/categories/mens-watches',
        icon: <Watch size={18} />,
      },
      {
        name: "Women's Watches",
        category: 'womens-watches',
        link: '/shop/categories/womens-watches',
        icon: <Watch size={18} />,
      },
    ],
  },
  { name: 'New Arrivals', link: '/new-arrivals', index: '04', icon: <Package size={18} /> },
  { name: 'Contact', link: '/contact', index: '05', icon: <Mail size={18} /> },
];

/** Morphing 3-bar -> X animated menu trigger */
function AnimatedMenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative flex h-4 w-[18px] flex-col items-center justify-between" aria-hidden="true">
      <motion.span
        className="block h-[1.8px] w-full origin-center rounded-full bg-current"
        animate={open ? { y: 7, rotate: 45 } : { y: 0, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      />
      <motion.span
        className="block h-[1.8px] w-3/4 self-start rounded-full bg-[#C8102E]"
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.16 }}
      />
      <motion.span
        className="block h-[1.8px] w-full origin-center rounded-full bg-current"
        animate={open ? { y: -7, rotate: -45 } : { y: 0, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      />
    </span>
  );
}

export function Navbar() {
  const location = useLocation();
  const { user, currentUser, logout } = useAuth();
  const { cartItemCount, wishlistItemCount } = useCartWishlist();

  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCatOpen, setIsSidebarCatOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuPulse, setMenuPulse] = useState(0);

  useEffect(() => {
    setIsCategoryDropdownOpen(false);
    setIsSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSidebarOpen(false);
        setIsCategoryDropdownOpen(false);
        setIsSidebarCatOpen(false);
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleSidebar = () => {
    setMenuPulse((c) => c + 1);
    setIsCategoryDropdownOpen(false);
    setIsSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
    setIsSidebarCatOpen(false);
  };

  const initials = currentUser?.fullName
    ? currentUser.fullName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase()
    : currentUser?.email?.slice(0, 2).toUpperCase();

  const categorySubMenu = NAV_ITEMS.find((n) => n.subMenu)?.subMenu || [];

  return (
    <>
      <header className={`nova-header ${scrolled ? 'scrolled' : ''}`}>
        <nav className="nova-nav" aria-label="Primary navigation">
          <div className="nova-brand-area">
            <motion.button
              type="button"
              className={`nova-menu-trigger ${isSidebarOpen ? 'is-open' : ''}`}
              onClick={toggleSidebar}
              aria-label={isSidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isSidebarOpen}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence>
                {menuPulse > 0 && (
                  <motion.span
                    key={menuPulse}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#C8102E]"
                    initial={{ scale: 0.8, opacity: 0.85 }}
                    animate={{ scale: 1.65, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </AnimatePresence>
              <AnimatedMenuIcon open={isSidebarOpen} />
            </motion.button>

            <Link to="/" className="nova-brand group" aria-label={`${BRAND.name} home`}>
              <NovaLogoIcon size={34} fireworks />
              <span className="nova-brand-wordmark">
                {BRAND.shortName} <span>{BRAND.accentName}</span>
              </span>
            </Link>
          </div>

          <ul className="desktop-nav">
            {NAV_ITEMS.map((item) => (
              <li key={item.name}>
                {item.subMenu ? (
                  <button
                    type="button"
                    className={`desktop-nav-link ${isCategoryDropdownOpen ? 'active' : ''}`}
                    onClick={() => setIsCategoryDropdownOpen((prev) => !prev)}
                    aria-expanded={isCategoryDropdownOpen}
                  >
                    {item.name}
                    <ChevronDown
                      className={`nav-chevron ${isCategoryDropdownOpen ? 'rotated' : ''}`}
                      size={14}
                    />
                  </button>
                ) : (
                  <NavLink
                    to={item.link}
                    end={item.link === '/'}
                    className={({ isActive }) => `desktop-nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.name}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>

          <div className="nova-actions">
            <motion.button
              type="button"
              className="nova-action-button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
            >
              <Search size={18} />
            </motion.button>

            <motion.div className="nova-desktop-action" whileHover={{ y: -2 }} whileTap={{ scale: 0.94 }}>
              <Link
                to="/wishlist"
                className="nova-action-button action-with-badge"
                aria-label={`Wishlist with ${wishlistItemCount} items`}
                title="My Wishlist"
              >
                <Heart size={18} />
                <AnimatePresence>
                  {wishlistItemCount > 0 && (
                    <motion.span
                      key={wishlistItemCount}
                      className="nova-count-badge wishlist-count"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                    >
                      {wishlistItemCount > 99 ? '99+' : wishlistItemCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            </motion.div>

            <motion.div className="nova-desktop-action" whileHover={{ y: -2 }} whileTap={{ scale: 0.94 }}>
              <Link
                to="/cart"
                className="nova-action-button action-with-badge"
                aria-label={`Cart with ${cartItemCount} items`}
                title="Shopping Cart"
              >
                <ShoppingBag size={18} />
                <AnimatePresence>
                  {cartItemCount > 0 && (
                    <motion.span
                      key={cartItemCount}
                      className="nova-count-badge cart-count"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                    >
                      {cartItemCount > 99 ? '99+' : cartItemCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            </motion.div>

            <span className="nova-action-divider" />

            {user ? (
              <Link
                to="/profile"
                className="nova-user-avatar"
                title="My Profile"
                aria-label="View your profile"
              >
                {initials || <User size={16} />}
              </Link>
            ) : (
              <Link
                to="/account"
                className="nova-account-button"
                title="Sign in to your account"
                aria-label="Sign in to your account"
              >
                <User size={15} />
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </nav>

        <AnimatePresence>
          {isCategoryDropdownOpen && (
            <motion.div
              className="nova-category-dropdown"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            >
              <div className="dropdown-heading">
                <div>
                  <span className="dropdown-eyebrow">{BRAND.name} · 2027</span>
                  <h3>Browse Departments</h3>
                  <p>Flagship phones, laptops, tablets, accessories, and watches.</p>
                </div>
                <button
                  type="button"
                  className="dropdown-close"
                  onClick={() => setIsCategoryDropdownOpen(false)}
                  aria-label="Close categories"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="dropdown-grid">
                {categorySubMenu.map((sub, idx) => (
                  <motion.div
                    key={sub.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <NavLink
                      to={sub.link}
                      className="dropdown-category-card"
                      onClick={() => setIsCategoryDropdownOpen(false)}
                    >
                      <span className="dropdown-category-icon">{sub.icon}</span>
                      <span className="dropdown-category-name">{sub.name}</span>
                      <ArrowUpRight className="dropdown-category-arrow" size={16} />
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              <Link
                to="/shop/categories"
                className="dropdown-footer"
                onClick={() => setIsCategoryDropdownOpen(false)}
              >
                <span>Explore all collections</span>
                <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="nova-mobile-nav" aria-label="Mobile navigation">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `mobile-nav-item ${isActive ? 'mobile-nav-active' : ''}`}
        >
          <span className="mobile-nav-icon">
            <Home size={19} />
          </span>
          <span className="mobile-nav-label">Home</span>
        </NavLink>

        <NavLink
          to="/shop"
          className={({ isActive }) => `mobile-nav-item ${isActive ? 'mobile-nav-active' : ''}`}
        >
          <span className="mobile-nav-icon">
            <ShoppingBag size={19} />
          </span>
          <span className="mobile-nav-label">Shop</span>
        </NavLink>

        <motion.button
          type="button"
          className={`mobile-nav-item ${isSidebarOpen ? 'mobile-nav-active' : ''}`}
          onClick={() => {
            setMenuPulse((c) => c + 1);
            setIsSidebarOpen(true);
            setIsSidebarCatOpen(true);
          }}
          whileTap={{ scale: 0.88 }}
          aria-label="Open categories"
        >
          <span className="mobile-nav-icon">
            <LayoutGrid size={19} />
          </span>
          <span className="mobile-nav-label">Categories</span>
        </motion.button>

        <NavLink
          to="/wishlist"
          className={({ isActive }) => `mobile-nav-item ${isActive ? 'mobile-nav-active' : ''}`}
        >
          <span className="mobile-nav-icon">
            <Heart size={19} />
            {wishlistItemCount > 0 && (
              <span className="mobile-nav-badge">
                {wishlistItemCount > 99 ? '99+' : wishlistItemCount}
              </span>
            )}
          </span>
          <span className="mobile-nav-label">Wishlist</span>
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) => `mobile-nav-item ${isActive ? 'mobile-nav-active' : ''}`}
        >
          <span className="mobile-nav-icon">
            <ShoppingBag size={19} />
            {cartItemCount > 0 && (
              <span className="mobile-nav-badge">{cartItemCount > 99 ? '99+' : cartItemCount}</span>
            )}
          </span>
          <span className="mobile-nav-label">Cart</span>
        </NavLink>
      </nav>

      {/* Luxury Obsidian Slide-Out Menu Drawer */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            className="nova-sidebar-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeSidebar}
          >
            <motion.aside
              className="nova-sidebar"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32, mass: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Main navigation"
            >
              <div className="sidebar-header">
                <div>
                  <Link to="/" className="nova-brand group" onClick={closeSidebar}>
                    <NovaLogoIcon size={34} fireworks darkBorder />
                    <span className="nova-brand-wordmark !text-white">
                      {BRAND.shortName} <span className="!text-[#E31B3C]">{BRAND.accentName}</span>
                    </span>
                  </Link>
                  <p>Ikeja, Lagos · {BRAND.phoneDisplay}</p>
                </div>
                <motion.button
                  type="button"
                  className="sidebar-close"
                  onClick={closeSidebar}
                  aria-label="Close menu"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.88 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="sidebar-content">
                <div className="sidebar-section-heading">
                  <span>NAVIGATION</span>
                  <span className="sidebar-section-line" />
                </div>

                <div className="sidebar-links">
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.div
                      key={item.name}
                      className="sidebar-menu-group"
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{
                        delay: 0.08 + idx * 0.055,
                        type: 'spring',
                        stiffness: 340,
                        damping: 28,
                      }}
                    >
                      {item.subMenu ? (
                        <>
                          <button
                            type="button"
                            className={`sidebar-link ${isSidebarCatOpen ? 'sidebar-link-open' : ''}`}
                            onClick={() => setIsSidebarCatOpen((prev) => !prev)}
                            aria-expanded={isSidebarCatOpen}
                          >
                            <span className="sidebar-link-index">{item.index}</span>
                            <span className="sidebar-link-icon">{item.icon}</span>
                            <span className="sidebar-link-name">{item.name}</span>
                            <ChevronDown
                              className={`sidebar-chevron ${isSidebarCatOpen ? 'rotated' : ''}`}
                              size={17}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isSidebarCatOpen && (
                              <motion.div
                                className="sidebar-submenu"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                              >
                                {item.subMenu.map((sub, subIdx) => (
                                  <motion.div
                                    key={sub.name}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: subIdx * 0.035 }}
                                  >
                                    <NavLink
                                      to={sub.link}
                                      className={({ isActive }) =>
                                        `sidebar-submenu-link ${
                                          isActive ? 'sidebar-submenu-active' : ''
                                        }`
                                      }
                                      onClick={closeSidebar}
                                    >
                                      <span className="sidebar-submenu-icon">{sub.icon}</span>
                                      <span>{sub.name}</span>
                                      <ArrowUpRight size={14} className="sidebar-submenu-arrow" />
                                    </NavLink>
                                  </motion.div>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <NavLink
                          to={item.link}
                          end={item.link === '/'}
                          className={({ isActive }) =>
                            `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
                          }
                          onClick={closeSidebar}
                        >
                          <span className="sidebar-link-index">{item.index}</span>
                          <span className="sidebar-link-icon">{item.icon}</span>
                          <span className="sidebar-link-name">{item.name}</span>
                          <ArrowUpRight className="sidebar-link-arrow" size={16} />
                        </NavLink>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="sidebar-section-heading sidebar-quick-heading">
                  <span>QUICK ACCESS</span>
                  <span className="sidebar-section-line" />
                </div>

                <motion.div
                  className="sidebar-quick-links"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.36, duration: 0.3 }}
                >
                  <Link to="/wishlist" onClick={closeSidebar}>
                    <Heart size={17} />
                    <span>My Wishlist</span>
                    {wishlistItemCount > 0 && (
                      <span className="sidebar-quick-count">{wishlistItemCount}</span>
                    )}
                  </Link>
                  <Link to="/cart" onClick={closeSidebar}>
                    <ShoppingBag size={17} />
                    <span>My Shopping Bag</span>
                    {cartItemCount > 0 && (
                      <span className="sidebar-quick-count">{cartItemCount}</span>
                    )}
                  </Link>
                </motion.div>
              </div>

              <div className="sidebar-footer">
                {user ? (
                  <div className="sidebar-user-card">
                    <Link to="/profile" className="sidebar-user-info" onClick={closeSidebar}>
                      <span className="sidebar-user-avatar">{initials || <User size={16} />}</span>
                      <span className="sidebar-user-details">
                        <strong>{currentUser?.fullName || 'My Account'}</strong>
                        <small>{currentUser?.email}</small>
                      </span>
                    </Link>
                    <button
                      type="button"
                      className="sidebar-logout"
                      onClick={() => {
                        closeSidebar();
                        logout();
                      }}
                      aria-label="Sign out"
                      title="Sign out"
                    >
                      <LogOut size={17} />
                    </button>
                  </div>
                ) : (
                  <Link to="/account" className="sidebar-signin" onClick={closeSidebar}>
                    <span className="sidebar-signin-icon">
                      <LogIn size={18} />
                    </span>
                    <span>
                      <strong>{BRAND.name}</strong>
                      <small>Sign in to your account</small>
                    </span>
                    <ArrowUpRight size={18} />
                  </Link>
                )}

                <div className="sidebar-footer-note">{BRAND.addressShort}</div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
