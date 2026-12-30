import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Star, Trash2 } from 'lucide-react';
import { Product } from '../data/products';
import { useCartWishlist } from '../context/CartWishlistContext';
import { formatNGN } from '../data/siteData';

interface ProductCardProps {
  product: Product;
  index?: number;
  badge?: string | null;
  priceFormatter?: (val: number) => string;
}

export function ProductCard({
  product,
  badge = null,
  priceFormatter = formatNGN,
}: ProductCardProps) {
  const {
    addToCart,
    removeFromCart,
    handleQuantityDecrement,
    handleQuantityIncrement,
    existingCartItem,
    existingWishlistItem,
    addToWishlist,
    removeFromWishlist,
  } = useCartWishlist();

  const [imgIdx, setImgIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  const gallery = [...new Set([product.thumbnail, ...(product.images || [])].filter(Boolean))];
  const activeImg = gallery[imgIdx] || product.thumbnail;

  const cartItem = existingCartItem(product.id);
  const isWishlisted = !!existingWishlistItem(product.id);
  const discount = Math.round(product.discountPercentage || 0);
  const stock = Math.max(0, Number(product.stock) || 0);
  const isOutOfStock = stock <= 0;
  const qty = Number(cartItem?.quantity) || 0;
  const originalPrice =
    discount > 0 && discount < 100
      ? product.price / (1 - product.discountPercentage / 100)
      : null;

  const switchImage = (nextIndex: number) => {
    if (nextIndex !== imgIdx) {
      setImgIdx(nextIndex);
      setImgError(false);
    }
  };

  return (
    <article className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-mist/90 bg-white transition-shadow duration-200 hover:border-ink/30 hover:shadow-[0_24px_48px_-24px_rgba(14,14,16,0.28)]">
      <div className="relative w-full min-w-0 shrink-0 overflow-hidden bg-[#F2F2F4]">
        <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden">
          {(badge || discount > 0) && (
            <span className="absolute left-3 top-3 z-10 rounded-full bg-[#C8102E] px-2.5 py-1 text-[10px] font-bold tracking-[0.04em] text-white shadow-sm">
              {badge || `-${discount}%`}
            </span>
          )}

          <motion.button
            type="button"
            whileTap={{ scale: 0.82 }}
            aria-label={
              isWishlisted
                ? `Remove ${product.title} from wishlist`
                : `Add ${product.title} to wishlist`
            }
            aria-pressed={isWishlisted}
            onClick={() =>
              isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product.id)
            }
            className={`absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full border shadow-sm backdrop-blur-md transition-all duration-200 ${
              isWishlisted
                ? 'border-[#C8102E] bg-[#C8102E] text-white'
                : 'border-white/70 bg-white/90 text-ink hover:border-ink hover:bg-ink hover:text-white'
            }`}
          >
            <Heart size={15} fill={isWishlisted ? 'currentColor' : 'none'} />
          </motion.button>

          {!imgError && activeImg ? (
            <Link
              to={`/product/${encodeURIComponent(product.title)}`}
              className="relative z-0 block h-full w-full"
            >
              <img
                src={activeImg}
                alt={product.title}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              />
            </Link>
          ) : (
            <div className="relative z-0 flex flex-col items-center gap-2 text-muted">
              <ShoppingBag size={26} />
              <span className="text-xs font-medium">{product.brand}</span>
            </div>
          )}

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => switchImage((imgIdx - 1 + gallery.length) % gallery.length)}
                aria-label="Previous product image"
                className="absolute left-2.5 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/90 text-ink shadow-sm backdrop-blur-md transition-all hover:bg-ink hover:text-white sm:opacity-0 sm:group-hover:opacity-100"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                onClick={() => switchImage((imgIdx + 1) % gallery.length)}
                aria-label="Next product image"
                className="absolute right-2.5 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/90 text-ink shadow-sm backdrop-blur-md transition-all hover:bg-ink hover:text-white sm:opacity-0 sm:group-hover:opacity-100"
              >
                <ChevronRight size={15} />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-muted">
          <span className="truncate font-semibold uppercase tracking-[0.08em] text-ink/70">
            {product.brand || 'TEGAS GADGETS'}
          </span>
          <span className="flex shrink-0 items-center gap-1 tabular-nums text-ink">
            <Star size={11} className="fill-[#C8102E] text-[#C8102E]" />
            {Number(product.rating || 0).toFixed(1)}
          </span>
        </div>

        <Link to={`/product/${encodeURIComponent(product.title)}`} className="mt-1.5">
          <h3
            title={product.title}
            className="line-clamp-2 min-h-[42px] text-[13.5px] font-bold leading-5 text-ink transition-colors duration-200 group-hover:text-[#C8102E] sm:text-[14.5px]"
          >
            {product.title}
          </h3>
        </Link>

        <div className="mt-1 text-[11px] capitalize text-muted">
          <span>{(product.category || 'general').replaceAll('-', ' ')}</span>
          <span aria-hidden="true" className="mx-1.5">·</span>
          <span className={isOutOfStock ? 'font-semibold text-[#C8102E]' : 'text-muted'}>
            {isOutOfStock ? 'Out of stock' : 'In stock'}
          </span>
        </div>

        <div className="mt-3.5 flex min-h-6 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-heading text-base font-extrabold tabular-nums text-ink sm:text-[18px]">
            {priceFormatter(product.price)}
          </span>
          {originalPrice && (
            <span className="text-[11px] tabular-nums text-muted line-through">
              {priceFormatter(originalPrice)}
            </span>
          )}
        </div>

        <div className="mt-auto pt-4">
          {cartItem ? (
            <div className="flex min-h-11 items-center gap-1 rounded-full border border-mist bg-cloud p-1">
              <motion.button
                type="button"
                whileTap={{ scale: 0.85 }}
                aria-label={`Decrease ${product.title} quantity`}
                disabled={qty <= 1}
                onClick={() => handleQuantityDecrement(product.id)}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-mist bg-white text-sm font-bold text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                −
              </motion.button>
              <span
                aria-live="polite"
                className="min-w-0 flex-1 text-center font-heading text-xs font-extrabold tabular-nums text-ink"
              >
                {qty}
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.85 }}
                aria-label={`Increase ${product.title} quantity`}
                disabled={qty >= stock}
                onClick={() => handleQuantityIncrement(product.id)}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-white transition-colors hover:bg-[#C8102E] disabled:cursor-not-allowed disabled:opacity-40"
              >
                +
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.85 }}
                aria-label={`Remove ${product.title} from cart`}
                title="Remove from cart"
                onClick={() => removeFromCart(product.id)}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-white hover:text-[#C8102E]"
              >
                <Trash2 size={14} />
              </motion.button>
            </div>
          ) : (
            <button
              type="button"
              disabled={isOutOfStock}
              onClick={() => !isOutOfStock && addToCart(product.id)}
              className={`tg-btn w-full !min-h-[42px] !px-4 !text-xs ${
                isOutOfStock
                  ? 'cursor-not-allowed border border-mist bg-cloud text-muted'
                  : 'tg-btn-primary'
              }`}
            >
              {isOutOfStock ? (
                'Out of stock'
              ) : (
                <>
                  <ShoppingBag size={14} />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
