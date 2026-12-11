import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Article } from '../types/health';

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      to={`/artikel/${article.slug}`}
      className="tactile-card group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 hover:border-teal-300"
    >
      <div>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-teal-50 px-2.5 py-1 font-semibold text-teal-800">
            {article.category}
          </span>
          <span className="text-slate-400">{article.updatedAt}</span>
        </div>

        <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-slate-900 group-hover:text-teal-700">
          {article.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>
      </div>

      <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-teal-600">
        <span>Baca artikel</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
