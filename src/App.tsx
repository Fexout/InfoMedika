import { useEffect } from 'react';
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Layout } from './components/Layout';
import { PageTransition } from './components/motion/PageTransition';
import { HomePage } from './pages/HomePage';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { SymptomCheckerPage } from './pages/SymptomCheckerPage';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, search]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center">
      <h1 className="text-xl font-extrabold text-slate-900">404</h1>
      <p className="mt-2 text-sm text-slate-600">
        Halaman tidak ditemukan.
      </p>
      <Link
        to="/"
        className="tactile-btn mt-4 inline-block rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage />
            </PageTransition>
          }
        />
        <Route
          path="/artikel"
          element={
            <PageTransition>
              <ArticlesPage />
            </PageTransition>
          }
        />
        <Route
          path="/artikel/:slug"
          element={
            <PageTransition>
              <ArticleDetailPage />
            </PageTransition>
          }
        />
        <Route
          path="/kalkulator"
          element={
            <PageTransition>
              <CalculatorPage />
            </PageTransition>
          }
        />
        <Route
          path="/cek-gejala"
          element={
            <PageTransition>
              <SymptomCheckerPage />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition>
              <NotFoundPage />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <AnimatedRoutes />
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
