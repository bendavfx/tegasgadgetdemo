import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Compass } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { Footer } from '../components/Footer';

export function NotFoundPage() {
  return (
    <>
      <section className="px-4 py-20 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mx-auto max-w-lg rounded-lg border border-mist bg-white p-8 text-center sm:p-12"
        >
          <p className="font-heading text-6xl font-bold tracking-tight text-brand-red sm:text-7xl">
            404
          </p>
          <h1 className="mt-3 font-heading text-2xl font-bold text-ink sm:text-3xl">
            Page not found
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted">
            The page you requested may have moved or does not exist. Return to the {BRAND.name}{' '}
            storefront or browse our catalog.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-red"
            >
              <ArrowLeft size={14} />
              Back to Home
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-md border border-mist bg-white px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
            >
              <Compass size={14} />
              Browse Shop
            </Link>
          </div>
        </motion.div>
      </section>
      <Footer />
    </>
  );
}
