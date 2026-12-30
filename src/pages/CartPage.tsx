import { Link } from 'react-router-dom';
import { ArrowRight, Check, ShoppingBag, Trash2 } from 'lucide-react';
import { useCartWishlist } from '../context/CartWishlistContext';
import { formatNGN } from '../data/siteData';
import { Footer } from '../components/Footer';

export function CartPage() {
  const {
    userCartItems,
    cartItemCount,
    cartTotal,
    handleQuantityIncrement,
    handleQuantityDecrement,
    removeFromCart,
    clearCart,
  } = useCartWishlist();

  const estimatedDelivery = userCartItems.length > 0 ? (cartTotal >= 500000 ? 0 : 3500) : 0;
  const grandTotal = cartTotal + estimatedDelivery;

  return (
    <>
      <section className="px-4 py-10 sm:px-6 sm:py-12 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {/* Header & Mobile-Safe 3-Step Checkout Progress */}
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-mist pb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-red">
                Your Bag
              </p>
              <h1 className="mt-1 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Shopping Cart
              </h1>
            </div>

            <div className="flex max-w-full flex-wrap items-center gap-1.5 text-[11px] font-semibold sm:gap-2.5 sm:text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-ink px-2.5 py-1.5 text-white sm:gap-2 sm:px-3">
                <span className="grid h-4 w-4 place-items-center rounded-sm bg-brand-red text-[10px] font-bold">
                  1
                </span>
                Cart
              </span>
              <span className="h-px w-3 bg-mist sm:w-5" />
              <span className="inline-flex items-center gap-1.5 rounded-md border border-mist bg-white px-2.5 py-1.5 text-muted sm:gap-2 sm:px-3">
                <span className="grid h-4 w-4 place-items-center rounded-sm bg-cloud text-[10px] font-bold text-ink">
                  2
                </span>
                Checkout
              </span>
              <span className="h-px w-3 bg-mist sm:w-5" />
              <span className="inline-flex items-center gap-1.5 rounded-md border border-mist bg-white px-2.5 py-1.5 text-muted sm:gap-2 sm:px-3">
                <Check size={12} />
                Done
              </span>
            </div>
          </div>

          {userCartItems.length > 0 ? (
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.95fr)]">
              {/* Itemized List */}
              <div className="min-w-0 overflow-hidden rounded-lg border border-mist bg-white">
                <div className="flex items-center justify-between border-b border-mist px-5 py-3.5">
                  <h2 className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-ink">
                    Items ({cartItemCount})
                  </h2>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-brand-red"
                  >
                    <Trash2 size={14} />
                    Clear cart
                  </button>
                </div>

                <div className="divide-y divide-mist">
                  {userCartItems.map((item) => {
                    const stockCap = Math.max(1, Number(item.stock) || 99);
                    const lineTotal = Number(item.price) * Number(item.quantity);
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <Link
                            to={`/product/${encodeURIComponent(item.title)}`}
                            className="h-20 w-20 shrink-0 overflow-hidden rounded-md border border-mist bg-[#F2F2F2] p-1.5"
                          >
                            <img
                              src={item.thumbnail}
                              alt={item.title}
                              className="h-full w-full rounded-sm object-cover"
                            />
                          </Link>
                          <div className="min-w-0">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                              {item.brand}
                            </p>
                            <Link
                              to={`/product/${encodeURIComponent(item.title)}`}
                              className="mt-0.5 block truncate font-heading text-sm font-bold text-ink transition-colors hover:text-brand-red sm:text-base"
                            >
                              {item.title}
                            </Link>
                            <p className="mt-1 text-xs font-medium tabular-nums text-muted">
                              {formatNGN(item.price)} each
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <div className="flex items-center gap-1 rounded-md border border-mist bg-cloud p-1">
                            <button
                              type="button"
                              onClick={() => handleQuantityDecrement(item.id)}
                              aria-label={`Decrease quantity for ${item.title}`}
                              className="grid h-8 w-8 place-items-center rounded-sm bg-white text-sm font-bold text-ink transition-colors hover:bg-brand-red hover:text-white"
                            >
                              −
                            </button>
                            <span className="min-w-8 text-center font-heading text-xs font-bold tabular-nums text-ink">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              disabled={item.quantity >= stockCap}
                              onClick={() => handleQuantityIncrement(item.id)}
                              aria-label={`Increase quantity for ${item.title}`}
                              className="grid h-8 w-8 place-items-center rounded-sm bg-ink text-sm font-bold text-white transition-colors hover:bg-brand-red disabled:opacity-40"
                            >
                              +
                            </button>
                          </div>

                          <div className="min-w-[96px] text-right">
                            <p className="font-heading text-sm font-bold tabular-nums text-ink">
                              {formatNGN(lineTotal)}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.title}`}
                            className="grid h-8 w-8 place-items-center rounded-md text-muted transition-colors hover:bg-brand-red/10 hover:text-brand-red"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order Summary Sidebar */}
              <aside className="sticky top-24 rounded-lg border border-mist bg-white p-6">
                <h2 className="font-heading text-base font-bold text-ink">Order Summary</h2>

                <dl className="mt-5 space-y-3 border-b border-mist pb-5 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-muted">Subtotal ({cartItemCount} items)</dt>
                    <dd className="font-heading font-semibold tabular-nums text-ink">
                      {formatNGN(cartTotal)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-muted">Estimated Delivery</dt>
                    <dd className="font-heading font-semibold tabular-nums text-ink">
                      {estimatedDelivery === 0 ? 'Free' : formatNGN(estimatedDelivery)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-center justify-between">
                  <span className="font-heading text-sm font-bold uppercase tracking-[0.06em] text-ink">
                    Total
                  </span>
                  <span className="font-heading text-2xl font-bold tabular-nums text-ink">
                    {formatNGN(grandTotal)}
                  </span>
                </div>

                <div className="mt-6 space-y-2.5">
                  <Link
                    to="/checkout"
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3.5 text-xs font-semibold text-white transition-colors hover:bg-brand-red"
                  >
                    Proceed to Checkout
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    to="/shop"
                    className="flex w-full items-center justify-center rounded-md border border-mist bg-white px-5 py-3 text-xs font-semibold text-ink transition-colors hover:border-ink"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </aside>
            </div>
          ) : (
            <div className="mx-auto max-w-md rounded-lg border border-mist bg-white px-6 py-14 text-center">
              <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-md border border-mist bg-cloud text-ink">
                <ShoppingBag size={24} />
              </div>
              <h2 className="font-heading text-xl font-bold text-ink">Your cart is empty</h2>
              <p className="mt-2.5 text-sm leading-6 text-muted">
                You have not added any phones, laptops, or accessories yet. Browse the catalog to
                get started.
              </p>
              <Link
                to="/shop"
                className="mt-7 inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-brand-red"
              >
                Start Shopping
                <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
