import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpenCheck, Lightbulb } from 'lucide-react';
import { ARTICLES, getArticleBySlug } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';
import { ReadingProgressBar } from '../components/motion/ReadingProgressBar';
import {
  FadeInStagger,
  FadeInStaggerItem,
} from '../components/motion/FadeInStagger';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <h1 className="text-lg font-bold text-slate-900">
          Artikel Tidak Ditemukan
        </h1>
        <Link
          to="/artikel"
          className="tactile-btn mt-4 inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Daftar Artikel</span>
        </Link>
      </div>
    );
  }

  const relatedArticles = article.relatedSlugs
    .map((relSlug) => ARTICLES.find((a) => a.slug === relSlug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <ReadingProgressBar />

      <div className="mx-auto max-w-3xl space-y-8">
        <Link
          to="/artikel"
          className="tactile-btn inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-semibold text-teal-700 hover:bg-teal-50"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Daftar Artikel</span>
        </Link>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-teal-50 px-3 py-1 font-semibold text-teal-800">
              {article.category}
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-500">Diperbarui {article.updatedAt}</span>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold leading-snug text-slate-900 sm:text-3xl">
            {article.title}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {article.excerpt}
          </p>

          <div className="article-prose mt-6 border-t border-slate-100 pt-6">
            {article.sections.map((section, idx) => (
              <section key={idx}>
                {section.heading && <h2>{section.heading}</h2>}
                {section.paragraphs?.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((item, bIdx) => (
                      <li key={bIdx}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.tip && (
                  <div className="my-4 flex items-start gap-2.5 rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-sm text-teal-950">
                    <Lightbulb className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-600" />
                    <div>
                      <strong className="block text-teal-900">Tips Praktis</strong>
                      <span>{section.tip}</span>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Medical Sources */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h2 className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
              <BookOpenCheck className="h-4 w-4 text-teal-600" />
              <span>Sumber Medis</span>
            </h2>
            <ul className="mt-2 space-y-1 text-xs text-slate-600">
              {article.sources.map((src, sIdx) => (
                <li key={sIdx}>
                  <strong className="text-slate-800">{src.name}:</strong>{' '}
                  {src.detail}
                </li>
              ))}
            </ul>
          </div>
        </article>

        {relatedArticles.length > 0 && (
          <section>
            <h2 className="mb-3 text-lg font-bold text-slate-900">
              Artikel Terkait
            </h2>
            <FadeInStagger className="grid gap-4 md:grid-cols-2">
              {relatedArticles.map((rel) => (
                <FadeInStaggerItem key={rel.slug}>
                  <ArticleCard article={rel} />
                </FadeInStaggerItem>
              ))}
            </FadeInStagger>
          </section>
        )}
      </div>
    </>
  );
}
