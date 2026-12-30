import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { BRAND, CATEGORIES, HERO_SLIDES, TESTIMONIALS } from '../data/siteData';
import { useProducts } from '../context/ProductsContext';
import { ProductCard } from '../components/ProductCard';
import { ScrollLoaderBar } from '../components/ScrollLoaderBar';
import { useProgressiveList } from '../hooks/useProgressiveList';
import { TgFireworks } from '../components/TgFireworks';
import { Footer } from '../components/Footer';

const TICKER_ITEMS = [
  'TEGAS GADGETS · Ikeja Flagship',
  'Happy New Year 2027',
  'Smartphones & Flagships',
  'Workstation Laptops',
  'Tablets & Accessories',
  'Men’s & Women’s Watches',
  'Suite C4, Goodness Plaza, Pepple St',
  'Direct Line: 0907 585 6555',
];

export function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [heroBurst, setHeroBurst] = useState(0);

  const { products } = useProducts();

  const currentSlide = HERO_SLIDES[slideIndex];
  const activeTestimonial = TESTIMONIALS[reviewIndex];

  const featuredProducts = [...products].sort((a, b) => b.rating - a.rating).slice(0, 12);
  const {
    visibleCount: visibleFeaturedCount,
    isLoadingMore: loadingMoreFeatured,
    hasMore: hasMoreFeatured,
    sentinelRef: featuredSentinelRef,
  } = useProgressiveList({
    totalItems: featuredProducts.length,
    initialCount: 6,
    batchSize: 6,
  });
  const displayedFeatured = featuredProducts.slice(0, visibleFeaturedCount);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => window.clearTimeout(timer);
  }, [slideIndex]);

  return (
    <>
      {/* Flagship Editorial Hero */}
      <section className="tg-hero-grid relative overflow-hidden border-b border-mist bg-white px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-12 lg:px-10">
        {/* Subtle atmospheric red & gold depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 h-[420px] w-[420px] rounded-full bg-[#C8102E]/[0.06] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 bottom-0 h-[300px] w-[300px] rounded-full bg-[#C9A24B]/[0.06] blur-3xl"
        />

        <div className="relative mx-auto max-w-[1380px]">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
            {/* Left Copy */}
            <div className="min-w-0">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-muted"
              >
                <span className="font-classic text-sm font-bold italic text-[#C8102E]">
                  Happy New Year 2027
                </span>
                <span aria-hidden="true" className="text-neutral-300">
                  ·
                </span>
                <span className="tracking-[0.06em] text-ink/75">
                  Ikeja Flagship Showroom
                </span>
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h1 className="text-balance font-heading text-[2.45rem] font-extrabold leading-[1.03] tracking-[-0.035em] text-ink sm:text-[3.5rem] lg:text-[4.1rem]">
                    {currentSlide.title}
                    <span className="mt-1 block font-classic text-[1.08em] font-bold italic tracking-[-0.01em] text-[#C8102E]">
                      {currentSlide.highlight}
                    </span>
                  </h1>

                  <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-[15.5px]">
                    {currentSlide.description}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <Link to={currentSlide.link} className="tg-btn tg-btn-primary">
                      <span>{currentSlide.ctaLabel}</span>
                      <span className="tg-btn-icon-chamber">
                        <ArrowRight size={14} />
                      </span>
                    </Link>

                    <Link to="/shop" className="tg-btn tg-btn-outline">
                      <span>Explore Catalog</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Animated Slide Controls with Countdown Bar */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-mist pt-5">
                <div className="flex items-center gap-3">
                  <span className="font-classic text-base font-bold tabular-nums text-ink">
                    {currentSlide.number}
                    <span className="text-muted"> / 03</span>
                  </span>
                  <div className="flex items-center gap-2">
                    {HERO_SLIDES.map((slide, idx) => {
                      const active = slideIndex === idx;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setSlideIndex(idx)}
                          aria-label={`Go to slide ${idx + 1}`}
                          aria-current={active ? 'true' : undefined}
                          className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                            active ? 'w-12 bg-neutral-200' : 'w-4 bg-neutral-300 hover:bg-ink'
                          }`}
                        >
                          {active && (
                            <motion.span
                              key={`bar-${slideIndex}`}
                              className="absolute inset-y-0 left-0 rounded-full bg-[#C8102E]"
                              initial={{ width: '0%' }}
                              animate={{ width: '100%' }}
                              transition={{ duration: 7.5, ease: 'linear' }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() =>
                      setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    aria-label="Previous slide"
                    className="grid h-10 w-10 place-items-center rounded-full border border-mist bg-white text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
                  >
                    <ChevronLeft size={17} />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="Next slide"
                    className="grid h-10 w-10 place-items-center rounded-full bg-[#0E0E10] text-white shadow-sm transition-colors hover:bg-[#C8102E]"
                  >
                    <ChevronRight size={17} />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Right Showcase Frame + Celebratory TG Fireworks Crest */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
              className="relative min-w-0"
            >
              <div className="relative overflow-hidden rounded-3xl border border-black/[0.08] bg-[#0E0E10] shadow-[0_32px_70px_-24px_rgba(14,14,16,0.34)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentSlide.image}
                    src={currentSlide.image}
                    alt={`${currentSlide.title} ${currentSlide.highlight}`}
                    initial={{ opacity: 0.2, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2, scale: 1.04 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="aspect-[4/3] w-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                </AnimatePresence>

                {/* Measured scrim for razor-sharp caption */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F3D77A]">
                      {currentSlide.eyebrow}
                    </p>
                    <p className="mt-0.5 font-heading text-base font-bold sm:text-lg">
                      {currentSlide.category}
                    </p>
                  </div>
                  <Link
                    to={currentSlide.link}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-[#C8102E] hover:text-white"
                    aria-label={currentSlide.ctaLabel}
                  >
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </div>

              {/* Interactive Classic TG Crest + New Year Fireworks Ring */}
              <motion.button
                type="button"
                onClick={() => setHeroBurst((c) => c + 1)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Celebrate New Year fireworks around TG logo"
                title="Click for New Year fireworks"
                className="group absolute -right-2 -top-5 z-20 flex h-24 w-24 items-center justify-center sm:-right-4 sm:-top-7 sm:h-28 sm:w-28"
              >
                <TgFireworks
                  width={180}
                  height={180}
                  variant="hero"
                  burstSignal={heroBurst}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                />
                <span className="relative z-10 flex h-16 w-16 flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/65 bg-[#0E0E10] shadow-[0_18px_40px_-10px_rgba(14,14,16,0.7)] ring-1 ring-white/15 sm:h-[72px] sm:w-[72px]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[3px] rounded-[13px] border border-[#C8102E]/75"
                  />
                  <span className="font-classic text-2xl font-bold leading-none tracking-[0.06em] text-white sm:text-[28px]">
                    TG
                  </span>
                  <span className="mt-0.5 text-[8px] font-bold tracking-[0.2em] text-[#F3D77A]">
                    2027
                  </span>
                </span>
              </motion.button>
            </motion.div>
          </div>

          {/* Quiet Store Strip */}
          <div className="mt-10 grid grid-cols-1 gap-5 border-t border-mist pt-7 sm:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-mist bg-cloud text-[#C8102E]">
                <MapPin size={17} />
              </span>
              <div className="text-xs leading-5">
                <p className="font-bold text-ink">Walk-in Showroom · Ikeja</p>
                <p className="text-muted">Suite C4, Goodness Plaza, Pepple Street</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-mist bg-cloud text-[#C8102E]">
                <Phone size={17} />
              </span>
              <div className="text-xs leading-5">
                <p className="font-bold text-ink">Direct Sales Line</p>
                <a href={BRAND.phoneHref} className="font-semibold tabular-nums text-muted hover:text-[#C8102E]">
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-mist bg-cloud text-[#C8102E]">
                <ShieldCheck size={17} />
              </span>
              <div className="text-xs leading-5">
                <p className="font-bold text-ink">Store Warranty &amp; Dispatch</p>
                <p className="text-muted">Tested before handover · Lagos &amp; nationwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Editorial Strip */}
      <div className="tg-marquee-wrap overflow-hidden border-b border-white/10 bg-[#0E0E10] py-3.5 text-white">
        <div className="tg-marquee-track items-center gap-10">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex shrink-0 items-center gap-10 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#C8102E]" />
            </span>
          ))}
        </div>
      </div>

      {/* Asymmetric Bento Department Showcase */}
      <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-[1380px]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8102E]">
                Departments
              </p>
              <h2 className="mt-1.5 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Curated by <span className="font-classic font-bold italic text-[#C8102E]">Category</span>
              </h2>
            </div>
            <Link
              to="/shop/categories"
              className="inline-flex w-fit items-center gap-1.5 text-xs font-bold text-ink underline decoration-mist underline-offset-4 transition-colors hover:text-[#C8102E] hover:decoration-[#C8102E] sm:text-sm"
            >
              All 6 departments
              <ArrowUpRight size={15} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {CATEGORIES.map((cat, idx) => {
              const spanClass =
                idx === 0
                  ? 'lg:col-span-2 lg:row-span-2 min-h-[260px] lg:min-h-[420px]'
                  : idx === 1
                  ? 'lg:col-span-2 min-h-[210px]'
                  : 'min-h-[196px]';

              return (
                <motion.div
                  key={cat.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={spanClass}
                >
                  <Link
                    to={cat.link}
                    className="group relative flex h-full w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-[#141417]"
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/30 to-black/5 transition-opacity duration-300 group-hover:from-black/88"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white sm:p-6">
                      <div>
                        <span className="font-classic text-sm font-bold italic text-[#F3D77A]">
                          0{idx + 1}
                        </span>
                        <h3 className="mt-0.5 font-heading text-lg font-bold tracking-tight sm:text-xl">
                          {cat.name}
                        </h3>
                      </div>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:border-[#C8102E] group-hover:bg-[#C8102E] group-hover:rotate-12">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="border-t border-mist bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-[1380px]">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8102E]">
                Selected Stock
              </p>
              <h2 className="mt-1.5 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Featured <span className="font-classic font-bold italic text-[#C8102E]">Collection</span>
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted">
                Top-rated devices ready for walk-in pickup in Ikeja or fast nationwide dispatch.
              </p>
            </div>

            <Link to="/shop" className="tg-btn tg-btn-outline w-fit shrink-0 !px-6">
              <span>View All Products</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 items-stretch gap-3 sm:grid-cols-3 sm:gap-5">
            {displayedFeatured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <ScrollLoaderBar
            sentinelRef={featuredSentinelRef}
            isLoadingMore={loadingMoreFeatured}
            hasMore={hasMoreFeatured}
            shownCount={displayedFeatured.length}
            totalCount={featuredProducts.length}
          />
        </div>
      </section>

      {/* Flagship Showroom Dark Feature Band */}
      <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-[1380px]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl bg-[#0E0E10] px-6 py-12 text-white sm:px-12 sm:py-16"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#C8102E]/25 blur-3xl"
            />
            <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F3D77A]">
                  Visit Our Lagos Showroom
                </p>
                <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                  Inspect in person before you{' '}
                  <span className="font-classic font-bold italic text-[#E31B3C]">buy.</span>
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                  {BRAND.address}
                </p>

                <div className="mt-8 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-6">
                  <div>
                    <p className="font-classic text-3xl font-bold tabular-nums text-white sm:text-4xl">
                      49+
                    </p>
                    <p className="mt-1 text-[11px] text-white/60">In-stock models</p>
                  </div>
                  <div>
                    <p className="font-classic text-3xl font-bold tabular-nums text-white sm:text-4xl">
                      6
                    </p>
                    <p className="mt-1 text-[11px] text-white/60">Departments</p>
                  </div>
                  <div>
                    <p className="font-classic text-3xl font-bold tabular-nums text-[#F3D77A] sm:text-4xl">
                      2027
                    </p>
                    <p className="mt-1 text-[11px] text-white/60">New Year edition</p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link to="/contact" className="tg-btn tg-btn-red">
                    <span>Directions &amp; Contact</span>
                    <span className="tg-btn-icon-chamber">
                      <ArrowRight size={14} />
                    </span>
                  </Link>
                  <a
                    href={BRAND.phoneHref}
                    className="tg-btn !border-white/25 !bg-white/10 !text-white hover:!border-white hover:!bg-white hover:!text-ink"
                  >
                    <Phone size={14} />
                    <span className="tabular-nums">{BRAND.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Classic Monogram Medallion */}
              <div className="relative flex items-center justify-center py-4">
                <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
                  <TgFireworks
                    width={280}
                    height={280}
                    variant="hero"
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  />
                  <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-3xl border border-[#D4AF37]/50 bg-[#141417] shadow-2xl ring-1 ring-white/10 sm:h-44 sm:w-44">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#C8102E]/65"
                    />
                    <span className="font-classic text-5xl font-bold leading-none tracking-[0.06em] text-white sm:text-6xl">
                      TG
                    </span>
                    <span className="mt-2 text-[9px] font-bold uppercase tracking-[0.26em] text-[#F3D77A]">
                      Ikeja · Lagos
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="border-t border-mist bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8102E]">
                Customer Feedback
              </p>
              <h2 className="mt-1.5 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Trusted by <span className="font-classic font-bold italic text-[#C8102E]">Buyers</span>
              </h2>
            </div>
            <p className="font-classic text-lg font-bold tabular-nums text-muted">
              {String(reviewIndex + 1).padStart(2, '0')} /{' '}
              {String(TESTIMONIALS.length).padStart(2, '0')}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-mist bg-cloud p-7 sm:p-10">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-2 select-none font-classic text-8xl font-bold leading-none text-[#C8102E]/10 sm:text-9xl"
            >
              &ldquo;
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10"
              >
                <div className="mb-5 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={15}
                      className={
                        i < activeTestimonial.rating
                          ? 'fill-[#C8102E] text-[#C8102E]'
                          : 'text-neutral-300'
                      }
                    />
                  ))}
                  <span className="ml-2 text-xs font-semibold tabular-nums text-muted">
                    {activeTestimonial.rating}.0 / 5
                  </span>
                </div>

                <p className="max-w-3xl font-classic text-2xl font-semibold italic leading-snug text-ink sm:text-[28px]">
                  &ldquo;{activeTestimonial.review}&rdquo;
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-mist pt-5">
                  <div className="text-xs">
                    <p className="font-heading text-sm font-bold text-ink">
                      {activeTestimonial.name}
                    </p>
                    <p className="mt-0.5 text-muted">
                      {activeTestimonial.role} · {activeTestimonial.product}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={() =>
                        setReviewIndex((prev) =>
                          prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous review"
                      className="grid h-10 w-10 place-items-center rounded-full border border-mist bg-white text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
                    >
                      <ChevronLeft size={17} />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={() =>
                        setReviewIndex((prev) =>
                          prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
                        )
                      }
                      aria-label="Next review"
                      className="grid h-10 w-10 place-items-center rounded-full bg-[#0E0E10] text-white transition-colors hover:bg-[#C8102E]"
                    >
                      <ChevronRight size={17} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
