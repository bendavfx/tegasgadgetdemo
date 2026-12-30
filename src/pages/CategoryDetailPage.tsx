import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Search, X } from 'lucide-react';
import { CATEGORIES, CATEGORY_META } from '../data/siteData';
import { useProducts } from '../context/ProductsContext';
import { ProductCard } from '../components/ProductCard';
import { ScrollLoaderBar } from '../components/ScrollLoaderBar';
import { useProgressiveList } from '../hooks/useProgressiveList';
import { Footer } from '../components/Footer';

export function CategoryDetailPage() {
  const { categoryName = '' } = useParams<{ categoryName: string }>();
  const { products } = useProducts();

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [inStockOnly, setInStockOnly] = useState(false);

  const category = CATEGORIES.find((c) => c.slug === categoryName);
  const meta = CATEGORY_META[categoryName];

  const categoryProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (p.category !== categoryName) return false;
      if (inStockOnly && p.stock <= 0) return false;
      if (query) {
        const hay = `${p.title} ${p.brand} ${p.description}`.toLowerCase();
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
  }, [products, categoryName, searchQuery, sortBy, inStockOnly]);

  const filterResetKey = `${categoryName}|${searchQuery.trim()}|${sortBy}|${inStockOnly}`;
  const { visibleCount, isLoadingMore, hasMore, sentinelRef } = useProgressiveList({
    totalItems: categoryProducts.length,
    initialCount: 6,
    batchSize: 6,
    resetKey: filterResetKey,
  });
  const displayedProducts = categoryProducts.slice(0, visibleCount);

  if (!category) {
    return (
      <>
        <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <h1 className="font-heading text-3xl font-extrabold text-ink">Category not found</h1>
          <p className="mt-3 text-sm text-muted">
            No department matches &ldquo;{categoryName}&rdquo;.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/shop/categories"
              className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-xs font-semibold text-white hover:bg-coral"
            >
              <ArrowLeft size={15} />
              All categories
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-xs font-semibold text-ink hover:border-ink"
            >
              Browse shop
            </Link>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <section className="border-b border-mist bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
        <div className="mx-auto max-w-[1360px]">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted">
            <Link to="/" className="hover:text-ink">
              Home
            </Link>
            <ChevronRight size={13} />
            <Link to="/shop/categories" className="hover:text-ink">
              Categories
            </Link>
            <ChevronRight size={13} />
            <span className="font-semibold text-ink">{category.name}</span>
          </nav>

          <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.85fr)]">
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
                {meta?.eyebrow || 'Department'}
              </p>
              <h1 className="mt-1.5 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                {category.name}
              </h1>
              <p className="mt-2.5 text-sm font-semibold text-ink/85 sm:text-base">
                {meta?.subtitle}
              </p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{meta?.description}</p>
            </div>
            <div className="overflow-hidden rounded-lg border border-mist bg-[#F2F2F2]">
              <img
                src={category.image}
                alt={category.name}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-6 flex flex-col gap-3 rounded-lg border border-mist bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 items-center gap-2 rounded-md border border-neutral-300 bg-cloud px-3 py-2 focus-within:border-ink focus-within:bg-white">
              <Search size={15} className="shrink-0 text-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search within ${category.name}...`}
                aria-label={`Search ${category.name}`}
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

            <div className="flex flex-wrap items-center gap-2.5">
              <label className="flex cursor-pointer items-center gap-2 rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-ink">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="h-3.5 w-3.5 rounded accent-coral"
                />
                <span>In stock only</span>
              </label>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort category products"
                className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-ink outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="name">Name (A–Z)</option>
              </select>
            </div>
          </div>

          <p className="mb-5 text-xs text-muted">
            Showing <span className="font-bold tabular-nums text-ink">{categoryProducts.length}</span>{' '}
            {categoryProducts.length === 1 ? 'item' : 'items'} in {category.name}
          </p>

          {categoryProducts.length > 0 ? (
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
                totalCount={categoryProducts.length}
              />
            </>
          ) : (
            <div className="rounded-lg border border-mist bg-white px-6 py-16 text-center">
              <h3 className="font-heading text-lg font-bold text-ink">No matching items</h3>
              <p className="mt-2 text-xs text-muted sm:text-sm">
                Clear your search filter to see everything stocked in {category.name}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setInStockOnly(false);
                }}
                className="mt-5 rounded-md bg-ink px-4 py-2.5 text-xs font-semibold text-white hover:bg-coral"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
