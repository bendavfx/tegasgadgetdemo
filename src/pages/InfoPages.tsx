import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  FileText,
  Headphones,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { BRAND, FAQS } from '../data/siteData';
import { Footer } from '../components/Footer';

const FAQ_ICONS = {
  truck: Truck,
  shield: ShieldCheck,
  headphones: Headphones,
  clock: Clock,
};

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-red">
            Help Center
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-sm leading-7 text-muted">
            Straightforward answers about ordering, pickup at our Ikeja office, delivery, and
            warranty support at {BRAND.name}.
          </p>

          <div className="mt-8 divide-y divide-mist overflow-hidden rounded-lg border border-mist bg-white">
            {FAQS.map((faq, idx) => {
              const Icon = FAQ_ICONS[faq.iconName];
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-mist bg-cloud text-ink">
                        <Icon size={16} />
                      </span>
                      <span className="font-heading text-sm font-bold text-ink sm:text-base">
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-muted transition-transform ${
                        isOpen ? 'rotate-180 text-brand-red' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-mist bg-cloud/50 px-5 pb-5 pt-4 text-sm leading-7 text-muted">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-mist bg-white p-6">
            <div>
              <h2 className="font-heading text-base font-bold text-ink">Still need help?</h2>
              <p className="mt-1 text-xs text-muted">
                Call{' '}
                <a href={BRAND.phoneHref} className="font-semibold text-ink hover:text-brand-red">
                  {BRAND.phoneDisplay}
                </a>{' '}
                or visit {BRAND.addressShort}.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-red"
            >
              Contact Store
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export function PrivacyPolicyPage() {
  return (
    <>
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-4xl rounded-lg border border-mist bg-white p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-red">
            <ShieldCheck size={14} />
            Privacy Policy
          </div>
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            How {BRAND.name} handles your data
          </h1>
          <div className="mt-6 space-y-5 text-sm leading-7 text-muted">
            <p>
              {BRAND.name} keeps your account profile, saved wishlist items, shopping cart, and
              order history stored locally in your browser so browsing and checkout stay fast and
              private.
            </p>
            <p>
              Contact details submitted at checkout or through our enquiry form are used solely to
              coordinate dispatch, confirm pickup at our Ikeja store, and answer product questions.
            </p>
            <p>
              For privacy requests, write to{' '}
              <a href={BRAND.emailHref} className="font-semibold text-ink hover:text-brand-red">
                {BRAND.email}
              </a>{' '}
              or call{' '}
              <a href={BRAND.phoneHref} className="font-semibold text-ink hover:text-brand-red">
                {BRAND.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto max-w-4xl rounded-lg border border-mist bg-white p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-red">
            <FileText size={14} />
            Terms of Service
          </div>
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {BRAND.name} Store Terms
          </h1>
          <div className="mt-6 space-y-5 text-sm leading-7 text-muted">
            <p>
              All products listed by {BRAND.name} display clear pricing in NGN, warranty coverage,
              and return guidance directly on each product page.
            </p>
            <p>
              Orders placed through checkout are subject to available inventory at {BRAND.address}.
              Delivery windows depend on Standard or Express dispatch selection.
            </p>
            <p>
              For returns, exchanges, or warranty claims, contact{' '}
              <a href={BRAND.emailHref} className="font-semibold text-ink hover:text-brand-red">
                {BRAND.email}
              </a>{' '}
              or call{' '}
              <a href={BRAND.phoneHref} className="font-semibold text-ink hover:text-brand-red">
                {BRAND.phoneDisplay}
              </a>{' '}
              with your TG order reference number.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
