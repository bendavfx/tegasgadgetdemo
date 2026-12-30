import { FLAGSHIP_CATALOG } from './flagshipCatalog';

export interface ProductReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  sku: string;
  warrantyInformation: string;
  shippingInformation: string;
  returnPolicy: string;
  availabilityStatus: string;
  thumbnail: string;
  images: string[];
  reviews: ProductReview[];
}

export const PRODUCTS_CATALOG: Product[] = FLAGSHIP_CATALOG;
