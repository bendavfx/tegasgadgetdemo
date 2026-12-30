import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCartWishlist } from '../context/CartWishlistContext';
import { formatNGN } from '../data/siteData';
import { ProductCard } from '../components/ProductCard';
import { Footer } from '../components/Footer';

export function WishlistPage() {
  const { userWishlistItems, clearWishlist } = useCartWishlist();
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const totalValue = userWishlistItems.reduce(
    (sum, item) => sum + (Number(item.price) || 0),
    0
  );

  return (
    <>
      <section className="border-b border-mist bg-white px-4 py-10 sm:px-6 sm:py-12 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-red">
                Saved List
              </p>
              <h1 className="mt-1.5 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Wishlist
              </h1>
              <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
                Keep track of devices you are considering and move them to your cart when you are
                ready to order.
              </p>
            </div>

            {userWishlistItems.length > 0 && (
              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-md border border-mist bg-cloud px-4 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
                    Saved Items
                  </p>
                  <p className="mt-0.5 font-heading text-lg font-bold tabular-nums text-ink">
                    {userWishlistItems.length}
                  </p>
                </div>
                <div className="rounded-md border border-mist bg-cloud px-4 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
                    Total Value
                  </p>
                  <p className="mt-0.5 font-heading text-lg font-bold tabular-nums text-ink">
                    {formatNGN(totalValue)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmClearOpen(true)}
                  className="inline-flex items-center gap-2 rounded-md border border-mist bg-white px-4 py-3 text-xs font-semibold text-ink transition-colors hover:border-brand-red hover:text-brand-red"
                >
                  <Trash2 size={14} />
                  Clear Wishlist
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="wishlistCollection" className="px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <div className="mx-auto max-w-7xl">
          {userWishlistItems.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
              {userWishlistItems.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-md rounded-lg border border-mist bg-white px-6 py-14 text-center">
              <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-md border border-mist bg-cloud text-ink">
                <Heart size={24} />
              </div>
              <h2 className="font-heading text-xl font-bold text-ink">
                Your wishlist is empty
              </h2>
              <p className="mt-2.5 text-sm leading-6 text-muted">
                Use the heart button on any product card to save phones, laptops, or accessories for
                later comparison.
              </p>
              <div className="mt-7 flex justify-center">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-brand-red"
                >
                  <ShoppingBag size={14} />
                  Browse Catalog
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {confirmClearOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConfirmClearOpen(false)}
            className="fixed inset-0 z-[1200] grid place-items-center bg-ink/50 p-4 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-lg border border-mist bg-white p-6 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-ink">Clear wishlist?</h3>
                  <p className="mt-1.5 text-xs leading-6 text-muted">
                    This removes all {userWishlistItems.length} saved items from your wishlist. You
                    can save them again anytime from the catalog.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmClearOpen(false)}
                  aria-label="Close modal"
                  className="grid h-8 w-8 place-items-center rounded-md border border-mist text-muted transition-colors hover:border-ink hover:text-ink"
                >
                  <X size={15} />
                </button>
              </div>
              <div className="mt-6 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmClearOpen(false)}
                  className="rounded-md border border-mist bg-white px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
                >
                  Keep items
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearWishlist();
                    setConfirmClearOpen(false);
                  }}
                  className="rounded-md bg-brand-red px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-red-dark"
                >
                  Clear all
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
