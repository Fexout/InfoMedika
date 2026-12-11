import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Search, X } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';
import {
  FadeInStagger,
  FadeInStaggerItem,
} from '../components/motion/FadeInStagger';
import type { ArticleCategory } from '../types/health';

const CATEGORIES: ('Semua' | ArticleCategory)[] = [
  'Semua',
  'Nutrisi',
  'Gaya Hidup',
  'Pertolongan Pertama',
  'Penyakit Umum',
];

export function ArticlesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('kategori') || 'Semua';
  const query = searchParams.get('q') || '';

  const updateFilter = (nextCategory: string, nextQuery: string) => {
    const params: Record<string, string> = {};
    if (nextCategory && nextCategory !== 'Semua') params.kategori = nextCategory;
    if (nextQuery.trim()) params.q = nextQuery;
    setSearchParams(params);
  };

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchCat =
        activeCategory === 'Semua' || article.category === activeCategory;
      const matchQuery =
        !normalized ||
        article.title.toLowerCase().includes(normalized) ||
        article.excerpt.toLowerCase().includes(normalized) ||
        article.category.toLowerCase().includes(normalized);
      return matchCat && matchQuery;
    });
  }, [activeCategory, query]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Artikel Kesehatan
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Pilih kategori atau ketik kata kunci untuk menemukan materi kesehatan.
        </p>
      </div>

      {/* Search & Category Pills */}
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => updateFilter(activeCategory, e.target.value)}
            placeholder="Ketik kata kunci artikel..."
            aria-label="Cari artikel"
            className="tactile-input w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateFilter(activeCategory, '')}
              aria-label="Hapus pencarian"
              className="tactile-btn absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => updateFilter(category, query)}
                className={`tactile-btn relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:text-teal-700'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="article-category-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-teal-600"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Staggered Grid or Empty State */}
      {filteredArticles.length > 0 ? (
        <FadeInStagger
          key={`${activeCategory}-${query}`}
          staggerDelay={0.05}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredArticles.map((article) => (
            <FadeInStaggerItem key={article.slug}>
              <ArticleCard article={article} />
            </FadeInStaggerItem>
          ))}
        </FadeInStagger>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center"
        >
          <BookOpen className="mx-auto h-9 w-9 text-slate-300" />
          <p className="mt-3 text-sm font-bold text-slate-900">
            Artikel tidak ditemukan
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Coba kata kunci lain atau tampilkan semua kategori.
          </p>
          <button
            type="button"
            onClick={() => updateFilter('Semua', '')}
            className="tactile-btn mt-4 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
          >
            Reset Filter
          </button>
        </motion.div>
      )}
    </div>
  );
}
