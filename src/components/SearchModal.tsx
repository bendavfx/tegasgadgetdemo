import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, CornerDownLeft, Package, Search, X } from 'lucide-react';
import { useProducts } from '../context/ProductsContext';
import { formatNGN, POPULAR_SEARCHES } from '../data/siteData';
import { Product } from '../data/products';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { products, isFetchingProducts } = useProducts();

  const handleClose = useCallback(() => {
    setQuery('');
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 160);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, handleClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((item) =>
        [item.title, item.category, item.brand, item.description]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6);
  }, [products, query]);

  const openProduct = (product: Product) => {
    handleClose();
    navigate(`/product/${encodeURIComponent(product.title)}`);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.length > 0) openProduct(results[0]);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <motion.div
            className="search-panel"
            initial={{ opacity: 0, y: -24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="search-panel-title"
          >
            <div className="search-panel-header">
              <div>
                <p className="search-eyebrow">TEGAS GADGETS</p>
                <h2 id="search-panel-title">Search catalog</h2>
                <p className="search-description">Find phones, laptops, tablets, watches, or accessories.</p>
              </div>
              <button
                type="button"
                className="search-close-btn"
                onClick={handleClose}
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </div>

            <form className="search-input-wrapper" onSubmit={onSubmit}>
              <Search className="search-input-icon" size={21} aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, brands, categories..."
                autoComplete="off"
                aria-label="Search products"
              />
              {query && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
              <button
                type="submit"
                className="search-submit-btn"
                disabled={results.length === 0}
                aria-label="Open first search result"
              >
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="search-content">
              {query.trim() ? (
                isFetchingProducts ? (
                  <div className="search-state">
                    <span className="search-spinner" />
                    <p>Finding your products...</p>
                  </div>
                ) : results.length > 0 ? (
                  <div className="search-results-section">
                    <div className="search-section-heading">
                      <span>
                        Search results
                        <span className="search-result-count">{results.length}</span>
                      </span>
                      <span className="search-trending-label">PRODUCTS</span>
                    </div>

                    <div className="search-results-list">
                      {results.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className="search-result-item"
                          onClick={() => openProduct(item)}
                        >
                          <div className="search-product-image">
                            {item.thumbnail ? (
                              <img src={item.thumbnail} alt={item.title} loading="lazy" />
                            ) : (
                              <Package size={23} />
                            )}
                          </div>
                          <div className="search-product-info">
                            <h3>{item.title}</h3>
                            <p>
                              {item.brand || item.category} · {item.category.replaceAll('-', ' ')}
                            </p>
                            <span className="search-product-price">{formatNGN(item.price)}</span>
                          </div>
                          <span className="search-result-arrow">
                            <ArrowUpRight size={18} />
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="search-results-footer">
                      <span>Showing {results.length} matching products</span>
                      <span className="search-enter-hint">
                        <CornerDownLeft size={13} />
                        Enter to open first result
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="search-empty-state">
                    <div className="search-empty-icon">
                      <Search size={25} />
                    </div>
                    <h3>No products found</h3>
                    <p>
                      We couldn&apos;t find anything matching <strong>&ldquo;{query}&rdquo;</strong>.
                      Try another product or category.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        inputRef.current?.focus();
                      }}
                    >
                      Clear search
                    </button>
                  </div>
                )
              ) : (
                <div className="popular-search-section">
                  <div className="search-section-heading">
                    <span>Popular searches</span>
                    <span className="search-trending-label">TRENDING</span>
                  </div>
                  <div className="popular-search-list">
                    {POPULAR_SEARCHES.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          setQuery(term);
                          inputRef.current?.focus();
                        }}
                        className="popular-search-chip"
                      >
                        <Search size={13} />
                        {term}
                      </button>
                    ))}
                  </div>
                  <div className="search-discovery">
                    <div className="search-discovery-icon">
                      <Package size={23} />
                    </div>
                    <div>
                      <h3>Explore something new</h3>
                      <p>Discover quality tech products selected for your lifestyle.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="search-panel-footer">
              <span>In-store pickup available in Ikeja, Lagos.</span>
              <button type="button" onClick={handleClose}>
                Close
                <X size={13} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
