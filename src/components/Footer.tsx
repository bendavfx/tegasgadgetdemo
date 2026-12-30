import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, FOOTER_CUSTOMER_LINKS, FOOTER_LEGAL_LINKS } from '../data/siteData';
import { useToast } from '../context/ToastContext';
import { NovaLogoIcon } from './NovaLogoIcon';

const EXPLORE_LINKS = [
  { name: 'Home', link: '/' },
  { name: 'Shop All', link: '/shop' },
  { name: 'Categories', link: '/shop/categories' },
  { name: 'New Arrivals', link: '/new-arrivals' },
  { name: 'Contact & Store', link: '/contact' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const { showToast } = useToast();

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    showToast({
      success: true,
      title: 'Subscribed',
      message: `We’ll send new stock alerts from ${BRAND.name} to ${newsletterEmail.trim()}.`,
    });
    setNewsletterEmail('');
  };

  return (
    <>
      <footer className="mt-16 border-t border-mist bg-white">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          {/* Elevated Obsidian Newsletter Band */}
          <div className="py-10 sm:py-12">
            <div className="relative overflow-hidden rounded-3xl bg-[#0E0E10] px-6 py-10 text-white sm:px-10 sm:py-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#C8102E]/25 blur-3xl"
              />
              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-lg">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E31B3C]">
                    Restock Alerts · 2027
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                    Be first to hear when flagship stock lands.
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    Quiet alerts for fresh phones, laptops, and New Year offers at Goodness Plaza,
                    Ikeja.
                  </p>
                </div>

                <form onSubmit={handleSubscribe} className="w-full max-w-md">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <input
                      id="newsletter-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="h-12 min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white outline-none backdrop-blur-sm transition-colors placeholder:text-white/50 focus:border-[#C8102E] focus:bg-white/15"
                    />
                    <button type="submit" className="tg-btn tg-btn-red !h-12 shrink-0 !px-6">
                      <span>Subscribe</span>
                      <span className="tg-btn-icon-chamber">
                        <ArrowRight size={14} />
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Footer Columns */}
          <div className="grid grid-cols-1 gap-10 border-t border-mist py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,1.2fr)]">
            <div className="max-w-sm">
              <Link
                to="/"
                aria-label={`${BRAND.name} home`}
                className="group inline-flex items-center gap-3"
              >
                <NovaLogoIcon size={38} fireworks />
                <span className="font-heading text-lg font-extrabold tracking-[0.1em] text-ink">
                  {BRAND.shortName} <span className="text-[#C8102E]">{BRAND.accentName}</span>
                </span>
              </Link>
              <p className="mt-4 text-sm leading-6 text-muted">
                Quality smartphones, laptops, tablets, smartwatches, and genuine accessories with
                direct walk-in support in Ikeja, Lagos.
              </p>
              <p className="mt-3 text-xs font-semibold text-ink">{BRAND.hours}</p>
            </div>

            <div>
              <h3 className="mb-4 font-heading text-xs font-bold uppercase tracking-[0.14em] text-ink">
                Shop
              </h3>
              <ul className="space-y-3">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.link}
                      className="text-sm text-muted transition-colors hover:text-[#C8102E]"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-heading text-xs font-bold uppercase tracking-[0.14em] text-ink">
                Customer Care
              </h3>
              <ul className="space-y-3">
                {FOOTER_CUSTOMER_LINKS.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.link}
                      className="text-sm text-muted transition-colors hover:text-[#C8102E]"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-heading text-xs font-bold uppercase tracking-[0.14em] text-ink">
                Visit or Call
              </h3>
              <div className="space-y-4 text-sm">
                <a
                  href={BRAND.phoneHref}
                  className="flex items-start gap-2.5 text-ink transition-colors hover:text-[#C8102E]"
                >
                  <Phone size={16} className="mt-0.5 shrink-0 text-[#C8102E]" />
                  <span className="font-bold tabular-nums">{BRAND.phoneDisplay}</span>
                </a>

                <a
                  href={BRAND.emailHref}
                  className="flex items-start gap-2.5 text-muted transition-colors hover:text-[#C8102E]"
                >
                  <Mail size={16} className="mt-0.5 shrink-0 text-[#C8102E]" />
                  <span className="break-all">{BRAND.email}</span>
                </a>

                <div className="flex items-start gap-2.5 text-muted">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-[#C8102E]" />
                  <span className="leading-6">{BRAND.address}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-mist py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted">
              © {year} <span className="font-bold text-ink">{BRAND.name}</span>. All rights
              reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {FOOTER_LEGAL_LINKS.map((item) => (
                <Link
                  key={item.name}
                  to={item.link}
                  className="text-xs text-muted transition-colors hover:text-[#C8102E]"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.7, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 12 }}
            whileHover={{ y: -3, scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            title="Back to top"
            className="fixed bottom-20 right-4 z-[100] flex h-11 w-11 items-center justify-center rounded-full border border-mist bg-[#0E0E10] text-white shadow-float transition-colors hover:border-[#C8102E] hover:bg-[#C8102E] md:bottom-6 sm:right-6"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
