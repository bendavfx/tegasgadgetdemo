import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { useProducts } from '../context/ProductsContext';
import { useCartWishlist } from '../context/CartWishlistContext';
import { BRAND, formatNGN } from '../data/siteData';
import { ProductCard } from '../components/ProductCard';
import { Footer } from '../components/Footer';

export function ProductDetailPage() {
  const { title = '' } = useParams<{ title: string }>();
  const { products } = useProducts();
  const {
    existingCartItem,
    existingWishlistItem,
    addToCart,
    handleQuantityIncrement,
    handleQuantityDecrement,
    addToWishlist,
    removeFromWishlist,
  } = useCartWishlist();

  const decodedTitle = decodeURIComponent(title);
  const product = products.find(
    (p) => p.title.toLowerCase() === decodedTitle.toLowerCase()
  );

  const [imgIdx, setImgIdx] = useState(0);

  const gallery = useMemo(() => {
    if (!product) return [];
    return [...new Set([product.thumbnail, ...(product.images || [])].filter(Boolean))];
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCat = products.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    const others = products.filter(
      (p) => p.category !== product.category && p.id !== product.id
    );
    return [...sameCat, ...others].slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <>
        <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <h1 className="font-heading text-3xl font-extrabold text-ink">Product not found</h1>
          <p className="mt-3 text-sm text-muted">
            We could not find &ldquo;{decodedTitle}&rdquo; in our catalog.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-xs font-semibold text-white hover:bg-coral"
            >
              <ArrowLeft size={15} />
              Back to Shop
            </Link>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  const cartItem = existingCartItem(product.id);
  const isWishlisted = !!existingWishlistItem(product.id);
  const discount = Math.round(product.discountPercentage || 0);
  const originalPrice =
    discount > 0 && discount < 100
      ? product.price / (1 - product.discountPercentage / 100)
      : null;
  const activeImg = gallery[imgIdx % Math.max(1, gallery.length)] || product.thumbnail;
  const stock = Math.max(0, Number(product.stock) || 0);
  const isOutOfStock = stock <= 0;

  return (
    <>
      <section className="px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
        <div className="mx-auto max-w-[1360px]">
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-2 text-xs text-muted"
          >
            <Link to="/" className="hover:text-ink">
              Home
            </Link>
            <ChevronRight size={13} />
            <Link to="/shop" className="hover:text-ink">
              Shop
            </Link>
            <ChevronRight size={13} />
            <Link
              to={`/shop/categories/${product.category}`}
              className="capitalize hover:text-ink"
            >
              {product.category.replaceAll('-', ' ')}
            </Link>
            <ChevronRight size={13} />
            <span className="truncate font-semibold text-ink">{product.title}</span>
          </nav>

          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Gallery */}
            <div className="min-w-0 lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-lg border border-mist bg-white p-3 sm:p-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#F2F2F2]">
                  {discount > 0 && (
                    <span className="absolute left-3 top-3 z-10 rounded-[4px] bg-coral px-2.5 py-1 text-[11px] font-bold text-white">
                      Save {discount}%
                    </span>
                  )}
                  {gallery.length > 1 && (
                    <span className="absolute right-3 top-3 z-10 rounded-[4px] bg-white/95 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-ink">
                      {(imgIdx % gallery.length) + 1} / {gallery.length}
                    </span>
                  )}

                  <img
                    src={activeImg}
                    alt={product.title}
                    className="h-full w-full object-cover"
                  />

                  {gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setImgIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                        }
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-md border border-mist bg-white/95 text-ink hover:bg-ink hover:text-white"
                      >
                        <ChevronLeft size={17} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setImgIdx((prev) => (prev + 1) % gallery.length)}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-md border border-mist bg-white/95 text-ink hover:bg-ink hover:text-white"
                      >
                        <ChevronRight size={17} />
                      </button>
                    </>
                  )}
                </div>

                {gallery.length > 1 && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {gallery.map((src, i) => (
                      <button
                        key={`${product.id}-g-${i}`}
                        type="button"
                        onClick={() => setImgIdx(i)}
                        aria-label={`Thumbnail ${i + 1}`}
                        className={`h-14 w-16 overflow-hidden rounded-[5px] border bg-[#F2F2F2] ${
                          imgIdx % gallery.length === i
                            ? 'border-coral ring-1 ring-coral'
                            : 'border-mist opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img src={src} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                <div className="rounded-lg border border-mist bg-white p-3 text-center">
                  <Truck size={17} className="mx-auto text-coral" />
                  <p className="mt-1.5 text-[11px] font-semibold text-ink">Fast Dispatch</p>
                </div>
                <div className="rounded-lg border border-mist bg-white p-3 text-center">
                  <ShieldCheck size={17} className="mx-auto text-coral" />
                  <p className="mt-1.5 text-[11px] font-semibold text-ink">Store Warranty</p>
                </div>
                <div className="rounded-lg border border-mist bg-white p-3 text-center">
                  <RotateCcw size={17} className="mx-auto text-coral" />
                  <p className="mt-1.5 text-[11px] font-semibold text-ink">Easy Returns</p>
                </div>
              </div>
            </div>

            {/* Purchase Module */}
            <div className="min-w-0 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span className="font-bold uppercase tracking-wider text-coral">
                    {product.brand || BRAND.name}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="capitalize">{(product.category || '').replaceAll('-', ' ')}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">SKU: TG-{product.id}</span>
                </div>

                <h1 className="mt-2 font-heading text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
                  {product.title}
                </h1>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1 font-semibold text-ink">
                    <Star size={14} className="fill-coral text-coral" />
                    <span className="tabular-nums">{product.rating.toFixed(1)}</span>
                    <span className="font-normal tabular-nums text-muted">
                      ({product.reviews?.length || 0} reviews)
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-neutral-300">·</span>
                  <span className={isOutOfStock ? 'font-semibold text-coral' : 'font-semibold text-ink'}>
                    {isOutOfStock ? 'Out of stock' : `In stock (${stock} units)`}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-mist bg-white p-5">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-heading text-3xl font-extrabold tabular-nums text-ink">
                    {formatNGN(product.price)}
                  </span>
                  {originalPrice && (
                    <span className="text-sm tabular-nums text-muted line-through">
                      {formatNGN(originalPrice)}
                    </span>
                  )}
                  {discount > 0 && (
                    <span className="text-xs font-bold text-coral">-{discount}% off</span>
                  )}
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                  {cartItem ? (
                    <div className="flex flex-1 items-center gap-3">
                      <div className="flex items-center gap-1.5 rounded-md border border-mist bg-cloud p-1">
                        <button
                          type="button"
                          onClick={() => handleQuantityDecrement(product.id)}
                          aria-label="Decrease quantity"
                          className="grid h-9 w-9 place-items-center rounded-[4px] border border-mist bg-white text-sm font-bold text-ink hover:border-ink"
                        >
                          −
                        </button>
                        <span className="min-w-8 text-center font-heading text-sm font-bold tabular-nums text-ink">
                          {cartItem.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={cartItem.quantity >= stock}
                          onClick={() => handleQuantityIncrement(product.id)}
                          aria-label="Increase quantity"
                          className="grid h-9 w-9 place-items-center rounded-[4px] bg-ink text-sm font-bold text-white hover:bg-coral disabled:opacity-40"
                        >
                          +
                        </button>
                      </div>
                      <Link
                        to="/cart"
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 text-xs font-semibold text-white hover:bg-coral"
                      >
                        <span>View Cart</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={isOutOfStock}
                      onClick={() => !isOutOfStock && addToCart(product.id)}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-coral disabled:cursor-not-allowed disabled:bg-cloud disabled:text-muted"
                    >
                      <ShoppingBag size={15} />
                      {isOutOfStock ? 'Out of stock' : 'Add to cart'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product.id)
                    }
                    className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-4 py-3 text-xs font-semibold transition-colors ${
                      isWishlisted
                        ? 'border-coral bg-coral text-white'
                        : 'border-neutral-300 bg-white text-ink hover:border-ink'
                    }`}
                  >
                    <Heart size={15} fill={isWishlisted ? 'currentColor' : 'none'} />
                    <span>{isWishlisted ? 'Saved' : 'Save'}</span>
                  </button>
                </div>

                <p className="mt-4 border-t border-mist pt-4 text-xs text-muted">
                  Questions before ordering? Call{' '}
                  <a href={BRAND.phoneHref} className="font-semibold tabular-nums text-ink hover:text-coral">
                    {BRAND.phoneDisplay}
                  </a>{' '}
                  or visit {BRAND.addressShort}.
                </p>
              </div>

              <div className="rounded-lg border border-mist bg-white p-5">
                <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-ink">
                  Description
                </h2>
                <p className="mt-2.5 text-sm leading-7 text-muted">{product.description}</p>
              </div>

              <div className="rounded-lg border border-mist bg-white p-5">
                <h2 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-ink">
                  Specifications
                </h2>
                <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="rounded-md bg-cloud p-3">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Brand</dt>
                    <dd className="mt-1 text-xs font-bold text-ink">{product.brand}</dd>
                  </div>
                  <div className="rounded-md bg-cloud p-3">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Item Code</dt>
                    <dd className="mt-1 font-heading text-xs font-bold tabular-nums text-ink">
                      TG-{product.id}
                    </dd>
                  </div>
                  <div className="rounded-md bg-cloud p-3">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Stock</dt>
                    <dd className="mt-1 text-xs font-bold tabular-nums text-ink">{stock} units</dd>
                  </div>
                  <div className="rounded-md bg-cloud p-3">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Warranty</dt>
                    <dd className="mt-1 text-xs font-bold text-ink">{product.warrantyInformation}</dd>
                  </div>
                  <div className="rounded-md bg-cloud p-3">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Shipping</dt>
                    <dd className="mt-1 text-xs font-bold text-ink">{product.shippingInformation}</dd>
                  </div>
                  <div className="rounded-md bg-cloud p-3">
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Returns</dt>
                    <dd className="mt-1 text-xs font-bold text-ink">{product.returnPolicy}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {product.reviews && product.reviews.length > 0 && (
            <div className="mt-14">
              <h2 className="font-heading text-xl font-bold text-ink sm:text-2xl">
                Customer Reviews
              </h2>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {product.reviews.map((rev, idx) => (
                  <div
                    key={`${rev.reviewerEmail}-${idx}`}
                    className="rounded-lg border border-mist bg-white p-5"
                  >
                    <div className="flex items-center gap-1 text-coral">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          size={13}
                          className={starIdx < rev.rating ? 'fill-current' : 'text-neutral-300'}
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-sm leading-6 text-ink">&ldquo;{rev.comment}&rdquo;</p>
                    <p className="mt-4 text-xs font-semibold text-muted">{rev.reviewerName}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-16">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
                  Related Items
                </p>
                <h2 className="mt-1 font-heading text-2xl font-bold text-ink">
                  You may also like
                </h2>
              </div>
              <Link
                to="/shop"
                className="text-xs font-semibold text-ink underline decoration-mist underline-offset-4 hover:text-coral hover:decoration-coral"
              >
                Explore shop
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
              {relatedProducts.map((item, idx) => (
                <ProductCard key={item.id} product={item} index={idx} />
              ))}
            </div>
          </div>

          <div className="mt-14 rounded-lg bg-ink px-6 py-9 text-white sm:px-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-coral">
                  {BRAND.name}
                </p>
                <h2 className="mt-1.5 font-heading text-2xl font-bold sm:text-3xl">
                  Inspect in person at Goodness Plaza, Ikeja.
                </h2>
                <p className="mt-2 text-xs leading-6 text-neutral-300 sm:text-sm">
                  {BRAND.address}
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-md bg-coral px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-ink"
              >
                Contact store
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
