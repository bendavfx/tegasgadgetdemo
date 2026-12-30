import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BRAND, CATEGORIES, CATEGORY_META } from '../data/siteData';
import { useProducts } from '../context/ProductsContext';
import { Footer } from '../components/Footer';

export function CategoriesPage() {
  const { products } = useProducts();

  return (
    <>
      <section className="border-b border-mist bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto grid max-w-[1360px] items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
              {BRAND.name} Departments
            </p>
            <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Browse by department
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Six focused categories covering smartphones, laptops, tablets, mobile accessories,
              and watches—ready to order online or pick up at our Ikeja store.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/shop"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-coral"
              >
                Shop all products
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/new-arrivals"
                className="inline-flex min-h-11 items-center rounded-md border border-neutral-300 bg-white px-5 py-3 text-xs font-semibold text-ink transition-colors hover:border-ink"
              >
                New arrivals
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {CATEGORIES.slice(0, 4).map((cat) => (
              <Link
                key={cat.slug}
                to={cat.link}
                className="group overflow-hidden rounded-lg border border-mist bg-[#F2F2F2] transition-colors hover:border-ink/50"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 bg-white px-3.5 py-2.5">
                  <span className="truncate font-heading text-xs font-bold text-ink group-hover:text-coral">
                    {cat.name}
                  </span>
                  <ArrowUpRight size={14} className="shrink-0 text-muted group-hover:text-coral" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
                Full Index
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold text-ink sm:text-3xl">
                All Departments
              </h2>
            </div>
            <p className="text-xs text-muted">
              {CATEGORIES.length} departments · {products.length} products
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => {
              const meta = CATEGORY_META[cat.slug];
              const count = products.filter((p) => p.category === cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  to={cat.link}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-mist bg-white transition-colors hover:border-ink/50"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F2F2F2]">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between text-[11px] text-muted">
                      <span className="font-semibold text-coral">{meta?.eyebrow}</span>
                      <span className="tabular-nums">{count} items</span>
                    </div>
                    <h3 className="mt-1.5 font-heading text-xl font-bold text-ink group-hover:text-coral">
                      {cat.name}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-muted">{meta?.description}</p>
                    <div className="mt-auto flex items-center justify-between border-t border-mist pt-4 text-xs font-semibold text-ink">
                      <span>Browse {cat.name}</span>
                      <ArrowRight size={14} className="text-muted group-hover:text-coral" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
