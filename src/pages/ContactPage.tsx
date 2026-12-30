import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { BRAND, FAQS } from '../data/siteData';
import { useToast } from '../context/ToastContext';
import { Footer } from '../components/Footer';

const FAQ_ICONS = {
  truck: Truck,
  shield: ShieldCheck,
  headphones: Headphones,
  clock: Clock,
};

const INPUT_CLASS =
  'mt-1.5 w-full rounded-md border border-mist bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-ink';

export function ContactPage() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Product enquiry');
  const [message, setMessage] = useState('');
  const [openFaq, setOpenFaq] = useState<number>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast({ warning: true, message: 'Please fill out your name, email, and message.' });
      return;
    }
    showToast({
      success: true,
      title: 'Message received',
      message: `Thanks ${name.trim()}, our Ikeja store team will reply to ${email.trim()} shortly.`,
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      {/* Store Info Hero */}
      <section className="border-b border-mist bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-red">
              Contact &amp; Store Location
            </p>
            <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Visit us in Ikeja or reach our desk directly.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Ask about current stock, phone and laptop specifications, pickup availability, or
              delivery timelines across Lagos and Nigeria.
            </p>
          </div>

          <div className="rounded-lg border border-mist bg-cloud p-6">
            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.12em] text-ink">
              {BRAND.name} — Storefront
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-brand-red" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                    Address
                  </dt>
                  <dd className="mt-0.5 leading-6 text-ink">{BRAND.address}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={17} className="mt-0.5 shrink-0 text-brand-red" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                    Phone / WhatsApp
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={BRAND.phoneHref}
                      className="font-heading font-bold tabular-nums text-ink hover:text-brand-red"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={17} className="mt-0.5 shrink-0 text-brand-red" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                    Opening Hours
                  </dt>
                  <dd className="mt-0.5 text-ink">{BRAND.hours}</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Contact Details Row */}
      <section id="contactDetails" className="px-4 pt-10 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
          <a
            href={BRAND.emailHref}
            className="group rounded-lg border border-mist bg-white p-6 transition-colors hover:border-ink"
          >
            <span className="grid h-10 w-10 place-items-center rounded-md border border-mist bg-cloud text-ink transition-colors group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-white">
              <Mail size={18} />
            </span>
            <h2 className="mt-4 font-heading text-sm font-bold text-ink">Email Support</h2>
            <p className="mt-1 break-all text-xs text-muted">{BRAND.email}</p>
          </a>

          <a
            href={BRAND.phoneHref}
            className="group rounded-lg border border-mist bg-white p-6 transition-colors hover:border-ink"
          >
            <span className="grid h-10 w-10 place-items-center rounded-md border border-mist bg-cloud text-ink transition-colors group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-white">
              <Phone size={18} />
            </span>
            <h2 className="mt-4 font-heading text-sm font-bold text-ink">Call the Store</h2>
            <p className="mt-1 font-heading text-xs font-semibold tabular-nums text-muted">
              {BRAND.phoneDisplay}
            </p>
          </a>

          <div className="rounded-lg border border-mist bg-white p-6">
            <span className="grid h-10 w-10 place-items-center rounded-md border border-mist bg-cloud text-ink">
              <MapPin size={18} />
            </span>
            <h2 className="mt-4 font-heading text-sm font-bold text-ink">Walk-In Pickup</h2>
            <p className="mt-1 text-xs leading-5 text-muted">{BRAND.addressShort}</p>
          </div>
        </div>
      </section>

      {/* Form + FAQ Accordion */}
      <section id="contactForm" className="px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)]">
          <form
            onSubmit={handleSubmit}
            className="min-w-0 rounded-lg border border-mist bg-white p-6 sm:p-8"
          >
            <h2 className="font-heading text-xl font-bold text-ink">Send a Message</h2>
            <p className="mt-1 text-xs text-muted">
              Leave your details and our team will respond with pricing and availability.
            </p>

            <div className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-semibold text-ink">Your Name</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Grace Williams"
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
                    placeholder="you@example.com"
                    className={INPUT_CLASS}
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-semibold text-ink">Topic</span>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={INPUT_CLASS}
                >
                  <option value="Product enquiry">Product enquiry</option>
                  <option value="Order tracking">Order tracking</option>
                  <option value="Store pickup">Store pickup</option>
                  <option value="Warranty & returns">Warranty &amp; returns</option>
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-ink">Message</span>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us the model or order reference you need help with..."
                  className={`${INPUT_CLASS} resize-none`}
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-brand-red"
              >
                <Send size={14} />
                Send Message
              </button>
            </div>
          </form>

          {/* Sticky FAQ Accordion */}
          <div className="space-y-4 lg:sticky lg:top-24">
            <h2 className="font-heading text-xl font-bold text-ink">Frequently Asked</h2>
            <div className="divide-y divide-mist overflow-hidden rounded-lg border border-mist bg-white">
              {FAQS.map((faq, idx) => {
                const Icon = FAQ_ICONS[faq.iconName];
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-3 p-4 text-left"
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-mist bg-cloud text-ink">
                          <Icon size={14} />
                        </span>
                        <span className="font-heading text-sm font-bold text-ink">
                          {faq.question}
                        </span>
                      </span>
                      <ChevronDown
                        size={16}
                        className={`shrink-0 text-muted transition-transform ${
                          isOpen ? 'rotate-180 text-brand-red' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden border-t border-mist bg-cloud/50 px-4 pb-4 pt-3 text-xs leading-6 text-muted"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="rounded-lg bg-ink p-6 text-white">
              <h3 className="font-heading text-base font-bold">Browse our current stock</h3>
              <p className="mt-1.5 text-xs leading-6 text-white/75">
                Explore laptops, smartphones, monitors, audio, and everyday accessories ready for
                pickup or delivery.
              </p>
              <Link
                to="/shop"
                className="mt-4 inline-flex items-center gap-2 rounded-md bg-brand-red px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-ink"
              >
                Open Shop
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
