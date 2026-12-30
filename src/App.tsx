import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { ProductsProvider } from './context/ProductsContext';
import { CartWishlistProvider } from './context/CartWishlistContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { NewArrivalsPage } from './pages/NewArrivalsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AuthPage } from './pages/AuthPage';
import { ProfilePage } from './pages/ProfilePage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage, PrivacyPolicyPage, TermsPage } from './pages/InfoPages';
import { NotFoundPage } from './pages/NotFoundPage';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/shop', element: <ShopPage /> },
      { path: '/shop/categories', element: <CategoriesPage /> },
      { path: '/shop/categories/:categoryName', element: <CategoryDetailPage /> },
      { path: '/new-arrivals', element: <NewArrivalsPage /> },
      { path: '/product/:title', element: <ProductDetailPage /> },
      { path: '/wishlist', element: <WishlistPage /> },
      { path: '/cart', element: <CartPage /> },
      { path: '/checkout', element: <CheckoutPage /> },
      { path: '/account', element: <AuthPage /> },
      { path: '/account/sign-in', element: <AuthPage /> },
      { path: '/account/sign-up', element: <AuthPage /> },
      { path: '/account/forgot-password', element: <AuthPage /> },
      { path: '/profile', element: <ProfilePage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/faq', element: <FaqPage /> },
      { path: '/privacy-policy', element: <PrivacyPolicyPage /> },
      { path: '/terms', element: <TermsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <ProductsProvider>
          <CartWishlistProvider>
            <RouterProvider router={router} />
          </CartWishlistProvider>
        </ProductsProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
