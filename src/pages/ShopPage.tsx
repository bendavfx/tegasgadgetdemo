import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { useProducts } from '../context/ProductsContext';
import { BRAND, CATEGORIES, formatNGN } from '../data/siteData';
import { ProductCard } from '../components/ProductCard';
import { ScrollLoaderBar } from '../components/ScrollLoaderBar';
import { useProgressiveList } from '../hooks/useProgressiveList';
import { Footer } from '../components/Footer';

const MAX_PRICE_CAP = 6500000;
const PRICE_PRESETS = [100000, 500000, 1500000, 3000000, MAX_PRICE_CAP];

export function ShopPage() {
  const { products } = useProducts();
  const carouselRef = useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE_CAP);
  const [minRating, setMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  const newArrivals = useMemo(
    () => [...products].sort((a, b) => b.id - a.id).slice(0, 8),
    [products]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    for (const p of products) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (p.price > maxPrice) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (inStockOnly && p.stock <= 0) return false;
      if (query) {
        const hay = `${p.title} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    switch (sortBy) {
      case 'price-low':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...list].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...list].sort((a, b) => b.rating - a.rating);
      case 'name':
        return [...list].sort((a, b) => a.title.localeCompare(b.title));
      default:
        return list;
    }
  }, [products, selectedCategory, maxPrice, minRating, inStockOnly, searchQuery, sortBy]);

  const filterResetKey = `${selectedCategory}|${maxPrice}|${minRating}|${inStockOnly}|${searchQuery.trim()}|${sortBy}`;
  const { visibleCount, isLoadingMore, hasMore, sentinelRef } = useProgressiveList({
    totalItems: filteredProducts.length,
    initialCount: 6,
    batchSize: 6,
    resetKey: filterResetKey,
  });
  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const activeFilterCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (maxPrice < MAX_PRICE_CAP ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setMaxPrice(MAX_PRICE_CAP);
    setMinRating(0);
    setInStockOnly(false);
    setSortBy('featured');
  };

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const distance = Math.min(360, carouselRef.current.clientWidth * 0.8);
    carouselRef.current.scrollBy({
      left: dir === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const renderFilterControls = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-mist pb-3.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} className="text-coral" />
          <h3 className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-ink">
            Filter Catalog
          </h3>
          {activeFilterCount > 0 && (
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-[3px] bg-coral px-1 text-[10px] font-bold tabular-nums text-white">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-muted hover:text-coral"
          >
            <RotateCcw size={12} />
            Reset
          </button>
        )}
      </div>

      {/* Category */}
      <div>
        <h4 className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
          Category
        </h4>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-ink text-white'
                : 'text-ink hover:bg-cloud'
            }`}
          >
            <span>All products</span>
            <span
              className={`text-[11px] font-semibold tabular-nums ${
                selectedCategory === 'all' ? 'text-white/80' : 'text-muted'
              }`}
            >
              {categoryCounts.all || 0}
            </span>
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs font-medium transition-colors ${
                  active ? 'bg-ink text-white' : 'text-ink hover:bg-cloud'
                }`}
              >
                <span className="truncate">{cat.name}</span>
                <span
                  className={`text-[11px] font-semibold tabular-nums ${
                    active ? 'text-white/80' : 'text-muted'
                  }`}
                >
                  {categoryCounts[cat.slug] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Max Price */}
      <div className="border-t border-mist pt-5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
            Max Price
          </h4>
          <span className="font-heading text-xs font-bold tabular-nums text-coral">
            {formatNGN(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={MAX_PRICE_CAP}
          step={50000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price filter"
          className="h-1.5 w-full cursor-pointer appearance-none rounded bg-neutral-200 accent-coral"
        />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {PRICE_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setMaxPrice(preset)}
              className={`rounded-[4px] border px-2 py-1 text-[10px] font-semibold tabular-nums transition-colors ${
                maxPrice === preset
                  ? 'border-ink bg-ink text-white'
                  : 'border-mist bg-white text-muted hover:border-ink hover:text-ink'
              }`}
            >
              {preset === MAX_PRICE_CAP ? 'All' : `≤ ${formatNGN(preset)}`}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="border-t border-mist pt-5">
        <h4 className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
          Customer Rating
        </h4>
        <div className="space-y-1">
          {[4, 3, 2, 1, 0].map((stars) => {
            const active = minRating === stars;
            return (
              <button
                key={stars}
                type="button"
                onClick={() => setMinRating(stars)}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-xs transition-colors ${
                  active
                    ? 'bg-cloud font-semibold text-ink ring-1 ring-ink/15'
                    : 'text-muted hover:bg-cloud hover:text-ink'
                }`}
              >
                {stars === 0 ? (
                  <span>All ratings</span>
                ) : (
                  <span className="flex items-center gap-1.5">
                    <span className="flex items-center text-coral">
                      {Array.from({ length: stars }).map((_, idx) => (
                        <Star key={idx} size={11} className="fill-current" />
                      ))}
                    </span>
                    <span className="tabular-nums">{stars}.0 & up</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability */}
      <div className="border-t border-mist pt-5">
        <label className="flex cursor-pointer items-center justify-between gap-3 rounded-md border border-mist bg-cloud px-3 py-2.5">
          <span className="text-xs font-semibold text-ink">In stock only</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-4 w-4 rounded accent-coral"
          />
        </label>
      </div>
    </div>
  );

  return (
    <>
      {/* Header Band */}
      <section className="border-b border-mist bg-white px-4 py-10 sm:px-6 sm:py-12 lg:px-10">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
              {BRAND.name} Catalog
            </p>
            <h1 className="mt-1.5 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Shop All Gadgets
            </h1>
            <p className="mt-2.5 text-sm leading-6 text-muted">
              Browse smartphones, laptops, tablets, smartwatches, and mobile accessories stocked
              for pickup in Ikeja or delivery nationwide.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#all-products"
              className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-md bg-ink px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-coral"
            >
              <span>Browse ({products.length})</span>
              <ArrowRight size={14} />
            </a>
            <Link
              to="/shop/categories"
              className="inline-flex min-h-10 items-center whitespace-nowrap rounded-md border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
            >
              Departments
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals Strip */}
      <section className="border-b border-mist bg-cloud px-4 py-10 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
                Recently Added
              </p>
              <h2 className="mt-1 font-heading text-xl font-bold text-ink sm:text-2xl">
                New Arrivals
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                aria-label="Scroll new arrivals left"
                className="grid h-8 w-8 place-items-center rounded-md border border-mist bg-white text-ink hover:border-ink"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                aria-label="Scroll new arrivals right"
                className="grid h-8 w-8 place-items-center rounded-md border border-mist bg-white text-ink hover:border-ink"
              >
                <ChevronRight size={16} />
              </button>
              <Link
                to="/new-arrivals"
                className="ml-2 text-xs font-semibold text-ink underline decoration-mist underline-offset-4 hover:text-coral hover:decoration-coral"
              >
                View all
              </Link>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {newArrivals.map((product, idx) => (
              <div
                key={product.id}
                className="w-[74%] shrink-0 snap-start sm:w-[44%] md:w-[31%] lg:w-[24%]"
              >
                <ProductCard product={product} index={idx} badge="NEW" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Catalog + Filter Sidebar */}
      <section id="all-products" className="px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col gap-8 lg:flex-row">
            <aside className="hidden w-64 shrink-0 lg:block">
              <div className="sticky top-24 rounded-lg border border-mist bg-white p-5">
                {renderFilterControls()}
              </div>
            </aside>

            <div className="min-w-0 flex-1">
              {/* Search & Sort Toolbar */}
              <div className="mb-5 flex flex-col gap-3 rounded-lg border border-mist bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 items-center gap-2 rounded-md border border-neutral-300 bg-cloud px-3 py-2 focus-within:border-ink focus-within:bg-white">
                  <Search size={15} className="shrink-0 text-muted" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search devices, brands, accessories..."
                    aria-label="Search shop catalog"
                    className="w-full min-w-0 bg-transparent text-xs text-ink outline-none placeholder:text-neutral-500 sm:text-sm"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="text-muted hover:text-coral"
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(true)}
                    className="inline-flex min-h-9 items-center gap-2 rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-ink lg:hidden"
                  >
                    <SlidersHorizontal size={14} className="text-coral" />
                    <span>Filters</span>
                    {activeFilterCount > 0 && (
                      <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-[3px] bg-coral px-1 text-[10px] font-bold text-white">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>

                  <label className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs text-muted sm:flex-initial">
                    <span className="hidden whitespace-nowrap font-medium sm:inline">Sort:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      aria-label="Sort products"
                      className="w-full min-w-0 bg-transparent font-semibold text-ink outline-none"
                    >
                      <option value="featured">Featured</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                      <option value="name">Name (A–Z)</option>
                    </select>
                  </label>
                </div>
              </div>

              {/* Active Filters & Result Count */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted">
                  Showing{' '}
                  <span className="font-bold tabular-nums text-ink">{displayedProducts.length}</span>{' '}
                  of <span className="font-bold tabular-nums text-ink">{filteredProducts.length}</span> items
                </p>

                {activeFilterCount > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedCategory !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setSelectedCategory('all')}
                        className="inline-flex items-center gap-1 rounded-[4px] border border-ink/20 bg-white px-2.5 py-1 text-[11px] font-semibold capitalize text-ink"
                      >
                        {selectedCategory.replaceAll('-', ' ')}
                        <X size={12} className="text-coral" />
                      </button>
                    )}
                    {maxPrice < MAX_PRICE_CAP && (
                      <button
                        type="button"
                        onClick={() => setMaxPrice(MAX_PRICE_CAP)}
                        className="inline-flex items-center gap-1 rounded-[4px] border border-ink/20 bg-white px-2.5 py-1 text-[11px] font-semibold tabular-nums text-ink"
                      >
                        Max {formatNGN(maxPrice)}
                        <X size={12} className="text-coral" />
                      </button>
                    )}
                    {minRating > 0 && (
                      <button
                        type="button"
                        onClick={() => setMinRating(0)}
                        className="inline-flex items-center gap-1 rounded-[4px] border border-ink/20 bg-white px-2.5 py-1 text-[11px] font-semibold tabular-nums text-ink"
                      >
                        {minRating}.0+ stars
                        <X size={12} className="text-coral" />
                      </button>
                    )}
                    {inStockOnly && (
                      <button
                        type="button"
                        onClick={() => setInStockOnly(false)}
                        className="inline-flex items-center gap-1 rounded-[4px] border border-ink/20 bg-white px-2.5 py-1 text-[11px] font-semibold text-ink"
                      >
                        In stock
                        <X size={12} className="text-coral" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="text-[11px] font-semibold text-coral hover:underline"
                    >
                      Clear all
                    </button>
                  </div>
                )}
              </div>

              {filteredProducts.length > 0 ? (
                <>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
                    {displayedProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                  <ScrollLoaderBar
                    sentinelRef={sentinelRef}
                    isLoadingMore={isLoadingMore}
                    hasMore={hasMore}
                    shownCount={displayedProducts.length}
                    totalCount={filteredProducts.length}
                  />
                </>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-lg border border-mist bg-white px-6 py-16 text-center">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-md border border-mist bg-cloud text-ink">
                    <Search size={20} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-ink">No matching products</h3>
                  <p className="mt-2 max-w-md text-xs leading-6 text-muted sm:text-sm">
                    Adjust your price range, remove search keywords, or reset your category filter.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-xs font-semibold text-white hover:bg-coral"
                  >
                    <RotateCcw size={14} />
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileFilterOpen(false)}
            className="fixed inset-0 z-[1000] bg-ink/45 lg:hidden"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-[min(340px,88vw)] flex-col bg-white shadow-float"
            >
              <div className="flex items-center justify-between border-b border-mist px-5 py-4">
                <span className="font-heading text-sm font-bold uppercase tracking-wider text-ink">
                  Filters
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filter drawer"
                  className="grid h-8 w-8 place-items-center rounded-md border border-mist bg-cloud text-ink hover:bg-ink hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">{renderFilterControls()}</div>
              <div className="border-t border-mist p-4">
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full rounded-md bg-ink py-3 text-xs font-semibold text-white hover:bg-coral"
                >
                  Show {filteredProducts.length} items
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
