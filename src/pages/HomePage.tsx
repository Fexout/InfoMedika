import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Search,
  Stethoscope,
} from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';

const QUICK_FEATURES = [
  {
    title: 'Artikel Kesehatan',
    description: 'Baca panduan nutrisi, gaya hidup, dan pertolongan pertama.',
    to: '/artikel',
    icon: BookOpen,
    iconBg: 'bg-emerald-100 text-emerald-700',
  },
  {
    title: 'Kalkulator Kesehatan',
    description: 'Hitung BMI, kebutuhan kalori (BMR & TDEE), dan air minum.',
    to: '/kalkulator',
    icon: Calculator,
    iconBg: 'bg-teal-100 text-teal-700',
  },
  {
    title: 'Cek Gejala Sederhana',
    description: 'Panduan awal keluhan ringan beserta tanda bahaya medis.',
    to: '/cek-gejala',
    icon: Stethoscope,
    iconBg: 'bg-sky-100 text-sky-700',
  },
];

export function HomePage() {
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();
  const latestArticles = ARTICLES.slice(0, 3);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = searchText.trim();
    navigate(q ? `/artikel?q=${encodeURIComponent(q)}` : '/artikel');
  };

  return (
    <div className="space-y-10">
      {/* Simple Hero Section */}
      <section className="rounded-2xl border border-teal-100 bg-teal-50/60 px-6 py-9 text-center sm:px-10 sm:py-12">
        <h1 className="mx-auto max-w-2xl text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Informasi &amp; Kalkulator Kesehatan Sederhana
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Langsung pakai tanpa login. Temukan panduan kesehatan harian, hitung
          kebutuhan tubuh, atau cek gejala awal secara cepat.
        </p>

        <form
          onSubmit={handleSearch}
          className="mx-auto mt-6 flex max-w-lg gap-2"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Cari topik kesehatan (mis. demam, nutrisi)..."
              aria-label="Cari topik kesehatan"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
          >
            Cari
          </button>
        </form>
      </section>

      {/* 3 Quick Access Cards */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-slate-900 sm:text-xl">
          Akses Cepat
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {QUICK_FEATURES.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-teal-300 hover:shadow-sm"
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconBg}`}
              >
                <item.icon className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-teal-600" />
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Articles */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            Artikel Terbaru
          </h2>
          <Link
            to="/artikel"
            className="inline-flex items-center gap-1 text-sm font-semibold text-teal-600 hover:underline"
          >
            <span>Lihat Semua</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {latestArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
