import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { ASSETS, BRAND } from '../data/siteData';
import { useProducts } from '../context/ProductsContext';
import { ProductCard } from '../components/ProductCard';
import { ScrollLoaderBar } from '../components/ScrollLoaderBar';
import { useProgressiveList } from '../hooks/useProgressiveList';
import { Footer } from '../components/Footer';

const ARRIVAL_CHIPS = [
  { label: 'All New', value: 'all' },
  { label: 'Smartphones', value: 'smartphones' },
  { label: 'Laptops', value: 'laptops' },
  { label: 'Tablets', value: 'tablets' },
  { label: 'Accessories', value: 'mobile-accessories' },
];

export function NewArrivalsPage() {
  const { products } = useProducts();

  const [selectedChip, setSelectedChip] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('latest');

  const latestEight = useMemo(() => {
    const newest = [...products].sort((a, b) => b.id - a.id).slice(0, 8);
    const query = searchQuery.trim().toLowerCase();
    const filtered = newest.filter((p) => {
      if (selectedChip !== 'all' && p.category !== selectedChip) return false;
      if (query) {
        const hay = `${p.title} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    switch (sortBy) {
      case 'price-low':
        return [...filtered].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...filtered].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...filtered].sort((a, b) => b.rating - a.rating);
      default:
        return filtered;
    }
  }, [products, selectedChip, searchQuery, sortBy]);

  const filterResetKey = `${selectedChip}|${searchQuery.trim()}|${sortBy}`;
  const { visibleCount, isLoadingMore, hasMore, sentinelRef } = useProgressiveList({
    totalItems: latestEight.length,
    initialCount: 6,
    batchSize: 6,
    resetKey: filterResetKey,
  });
  const displayedArrivals = latestEight.slice(0, visibleCount);

  return (
    <>
      <section className="border-b border-mist bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto grid max-w-[1360px] items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
              Latest Stock · {BRAND.name}
            </p>
            <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
              New Arrivals
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted sm:text-base">
              The eight most recent additions to our catalog—inspected and ready for Ikeja pickup
              or nationwide delivery.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#arrival-collection"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-coral"
              >
                View new stock
                <ArrowRight size={15} />
              </a>
              <Link
                to="/shop"
                className="inline-flex min-h-11 items-center rounded-md border border-neutral-300 bg-white px-5 py-3 text-xs font-semibold text-ink transition-colors hover:border-ink"
              >
                Browse full catalog
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-mist bg-[#F2F2F2]">
            <img
              src={ASSETS.headphones}
              alt="Featured new arrival headphones"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="flex items-center justify-between bg-white px-4 py-3 text-xs">
              <span className="font-heading font-bold text-ink">Audio & Accessories</span>
              <span className="font-semibold tabular-nums text-coral">08 new items</span>
            </div>
          </div>
        </div>
      </section>

      <section id="arrival-collection" className="px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-6 flex flex-col gap-3 rounded-lg border border-mist bg-white p-3.5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {ARRIVAL_CHIPS.map((chip) => {
                const active = selectedChip === chip.value;
                return (
                  <button
                    key={chip.value}
                    type="button"
                    onClick={() => setSelectedChip(chip.value)}
                    className={`whitespace-nowrap rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-ink text-white'
                        : 'border border-mist bg-cloud text-ink hover:border-ink/40'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>

            <div className="flex w-full flex-wrap items-center gap-2 lg:w-auto">
              <div className="flex w-full flex-1 items-center gap-2 rounded-md border border-neutral-300 bg-cloud px-3 py-2 focus-within:border-ink focus-within:bg-white sm:w-56 sm:flex-initial">
                <Search size={14} className="shrink-0 text-muted" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search arrivals..."
                  aria-label="Search new arrivals"
                  className="w-full min-w-0 bg-transparent text-xs text-ink outline-none placeholder:text-neutral-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="text-muted hover:text-coral"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort new arrivals"
                className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-ink outline-none"
              >
                <option value="latest">Latest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {latestEight.length > 0 ? (
            <>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
                {displayedArrivals.map((product) => (
                  <ProductCard key={product.id} product={product} badge="NEW" />
                ))}
              </div>
              <ScrollLoaderBar
                sentinelRef={sentinelRef}
                isLoadingMore={isLoadingMore}
                hasMore={hasMore}
                shownCount={displayedArrivals.length}
                totalCount={latestEight.length}
              />
            </>
          ) : (
            <div className="rounded-lg border border-mist bg-white px-6 py-16 text-center">
              <h3 className="font-heading text-lg font-bold text-ink">
                No arrivals match that filter
              </h3>
              <p className="mt-2 text-xs text-muted sm:text-sm">
                Reset your category or search query to see all latest arrivals.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedChip('all');
                  setSearchQuery('');
                }}
                className="mt-5 rounded-md bg-ink px-4 py-2.5 text-xs font-semibold text-white hover:bg-coral"
              >
                Show all arrivals
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
