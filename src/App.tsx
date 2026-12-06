import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ROUTES } from './data/site';
import Home from './pages/Home';

const Mascots = lazy(() => import('./pages/Mascots'));
const Stories = lazy(() => import('./pages/stories/Stories'));
const Journey = lazy(() => import('./pages/Journey'));
const Exhibition = lazy(() => import('./pages/exhibition/Exhibition'));
const Studio = lazy(() => import('./pages/studio/Studio'));
const Street = lazy(() => import('./pages/Street'));
const Shop = lazy(() => import('./pages/shop/Shop'));
const Product = lazy(() => import('./pages/shop/Product'));
const Cart = lazy(() => import('./pages/shop/Cart'));
const Checkout = lazy(() => import('./pages/shop/Checkout'));
const Confirm = lazy(() => import('./pages/shop/Confirm'));
const Passport = lazy(() => import('./pages/Passport'));
const Faq = lazy(() => import('./pages/Faq'));
const Contact = lazy(() => import('./pages/Contact'));
const Sources = lazy(() => import('./pages/Sources'));
const NotFound = lazy(() => import('./pages/NotFound'));

function Loading() {
  return (
    <div className="page-loading" role="status" aria-live="polite">
      <img src="/assets/brand/logo.webp" alt="" width={120} />
      <span>Lộc cộc… đang mở trang</span>
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path={ROUTES.home} element={<Home />} />
          <Route path={ROUTES.mascots} element={<Mascots />} />
          <Route path={ROUTES.stories} element={<Stories />} />
          <Route path={ROUTES.journey} element={<Journey />} />
          <Route path={ROUTES.exhibition} element={<Exhibition />} />
          <Route path={ROUTES.studio} element={<Studio />} />
          <Route path={ROUTES.street} element={<Street />} />
          <Route path={ROUTES.shop} element={<Shop />} />
          <Route path={`${ROUTES.shop}/:slug`} element={<Product />} />
          <Route path={ROUTES.cart} element={<Cart />} />
          <Route path={ROUTES.checkout} element={<Checkout />} />
          <Route path={ROUTES.confirm} element={<Confirm />} />
          <Route path={ROUTES.passport} element={<Passport />} />
          <Route path={ROUTES.faq} element={<Faq />} />
          <Route path={ROUTES.contact} element={<Contact />} />
          <Route path={ROUTES.sources} element={<Sources />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}
