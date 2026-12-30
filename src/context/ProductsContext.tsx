import React, { createContext, useContext, useMemo } from 'react';
import { Product, PRODUCTS_CATALOG } from '../data/products';

interface ProductsContextValue {
  products: Product[];
  smartphonesProduct: Product[];
  laptopsProduct: Product[];
  tabletsProduct: Product[];
  mobileAccessoriesProduct: Product[];
  mensWatchesProduct: Product[];
  womensWatchesProduct: Product[];
  isFetchingProducts: boolean;
}

const ProductsContext = createContext<ProductsContextValue | null>(null);

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProducts must be used inside ProductsProvider');
  return ctx;
}

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const value = useMemo<ProductsContextValue>(() => {
    const products = PRODUCTS_CATALOG;
    return {
      products,
      smartphonesProduct: products.filter((p) => p.category === 'smartphones'),
      laptopsProduct: products.filter((p) => p.category === 'laptops'),
      tabletsProduct: products.filter((p) => p.category === 'tablets'),
      mobileAccessoriesProduct: products.filter((p) => p.category === 'mobile-accessories'),
      mensWatchesProduct: products.filter((p) => p.category === 'mens-watches'),
      womensWatchesProduct: products.filter((p) => p.category === 'womens-watches'),
      isFetchingProducts: false,
    };
  }, []);

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}
