import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import symptomData from '../data/symptomTree.json';
import { ARTICLES } from '../data/articles';
import { DirectionalStepContainer } from '../components/motion/DirectionalStep';
import {
  FadeInStagger,
  FadeInStaggerItem,
} from '../components/motion/FadeInStagger';
import type {
  SymptomComplaint,
  SymptomOutcome,
  SymptomTreeData,
} from '../types/health';

const tree = symptomData as SymptomTreeData;

const URGENCY_BADGE: Record<SymptomOutcome['urgency'], string> = {
  ringan: 'bg-emerald-100 text-emerald-800',
  perhatian: 'bg-amber-100 text-amber-900',
  segera: 'bg-rose-100 text-rose-800',
};

export function SymptomCheckerPage() {
  const prefersReducedMotion = useReducedMotion();
  const [acceptedDisclaimer, setAcceptedDisclaimer] = useState(false);
  const [selectedComplaint, setSelectedComplaint] =
    useState<SymptomComplaint | null>(null);
  const [nodeHistory, setNodeHistory] = useState<string[]>([]);
  const [outcome, setOutcome] = useState<SymptomOutcome | null>(null);
  const [direction, setDirection] = useState<number>(1);

  const currentNodeId = nodeHistory[nodeHistory.length - 1];
  const currentNode = currentNodeId ? tree.nodes[currentNodeId] : undefined;

  // Step key & progress calculation purely for visual feedback
  const stepKey = !acceptedDisclaimer
    ? 'disclaimer'
    : !selectedComplaint
      ? 'complaint-picker'
      : outcome
        ? `outcome-${outcome.id}`
        : `node-${currentNodeId}`;

  const progressRatio = !acceptedDisclaimer
    ? 0.1
    : !selectedComplaint
      ? 0.25
      : outcome
        ? 1
        : Math.min(0.88, 0.25 + nodeHistory.length * 0.2);

  const handleAcceptDisclaimer = () => {
    setDirection(1);
    setAcceptedDisclaimer(true);
  };

  const handleSelectComplaint = (complaint: SymptomComplaint) => {
    setDirection(1);
    setSelectedComplaint(complaint);
    setNodeHistory([complaint.startNodeId]);
    setOutcome(null);
  };

  const handleSelectOption = (option: {
    nextNodeId?: string;
    outcomeId?: string;
  }) => {
    setDirection(1);
    if (option.outcomeId && tree.outcomes[option.outcomeId]) {
      setOutcome(tree.outcomes[option.outcomeId]);
      return;
    }
    if (option.nextNodeId && tree.nodes[option.nextNodeId]) {
      setNodeHistory((prev) => [...prev, option.nextNodeId!]);
    }
  };

  const handleBack = () => {
    setDirection(-1);
    if (outcome) {
      setOutcome(null);
      return;
    }
    if (nodeHistory.length > 1) {
      setNodeHistory((prev) => prev.slice(0, -1));
      return;
    }
    setSelectedComplaint(null);
    setNodeHistory([]);
  };

  const handleReset = () => {
    setDirection(-1);
    setSelectedComplaint(null);
    setNodeHistory([]);
    setOutcome(null);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Cek Gejala Sederhana
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Panduan awal berbasis pertanyaan singkat untuk membantu mengenali
          kondisi ringan dan tanda bahaya.
        </p>
      </div>

      {/* Animated Step-Progress Bar */}
      <div
        aria-label="Progres pengecekan gejala"
        className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80"
      >
        <motion.div
          initial={false}
          animate={{ scaleX: progressRatio }}
          transition={{
            duration: prefersReducedMotion ? 0.05 : 0.3,
            ease: 'easeOut',
          }}
          style={{ originX: 0 }}
          className="h-full w-full rounded-full bg-teal-600"
        />
      </div>

      {/* Directional Step Transitions */}
      <DirectionalStepContainer stepKey={stepKey} direction={direction}>
        {!acceptedDisclaimer ? (
          /* 1. Disclaimer Wajib */
          <motion.section
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.25, ease: 'easeOut' }}
            className="rounded-2xl border border-amber-200 bg-white p-6 shadow-xs"
          >
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Disclaimer Medis
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Fitur ini hanya merupakan <strong>panduan informasi awal</strong>{' '}
                  dan bukan pengganti diagnosis atau pemeriksaan dokter. Jika
                  mengalami kondisi darurat (sesak napas berat, nyeri dada hebat,
                  atau penurunan kesadaran), segera ke IGD terdekat.
                </p>
                <button
                  type="button"
                  onClick={handleAcceptDisclaimer}
                  className="tactile-btn mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700"
                >
                  <span>Mengerti &amp; Mulai Cek</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.section>
        ) : !selectedComplaint ? (
          /* 2a. Pilih Keluhan Utama */
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              Pilih keluhan utama yang dirasakan:
            </h2>
            <FadeInStagger className="mt-4 space-y-2.5" staggerDelay={0.04}>
              {tree.complaints.map((item) => (
                <FadeInStaggerItem key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectComplaint(item)}
                    className="tactile-card group flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-teal-500 hover:bg-teal-50/30"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-teal-700">
                        {item.label}
                      </p>
                      <p className="text-xs text-slate-500">{item.subtitle}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-1 group-hover:text-teal-600" />
                  </button>
                </FadeInStaggerItem>
              ))}
            </FadeInStagger>
          </section>
        ) : outcome ? (
          /* 3. Hasil Panduan Awal (Staggered Hierarchy) */
          <FadeInStagger
            staggerDelay={0.06}
            className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <FadeInStaggerItem>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-500">
                  Keluhan: {selectedComplaint.label}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    URGENCY_BADGE[outcome.urgency]
                  }`}
                >
                  {outcome.urgency === 'segera'
                    ? 'Segera ke Dokter / IGD'
                    : outcome.urgency === 'perhatian'
                      ? 'Disarankan Periksa Dokter'
                      : 'Panduan Kondisi Ringan'}
                </span>
              </div>

              <div className="mt-3">
                <h2 className="text-xl font-extrabold text-slate-900">
                  {outcome.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {outcome.summary}
                </p>
              </div>
            </FadeInStaggerItem>

            {/* Kemungkinan Kondisi */}
            <FadeInStaggerItem>
              <h3 className="text-sm font-bold text-slate-900">
                Kemungkinan Kondisi
              </h3>
              <ul className="mt-2 space-y-2">
                {outcome.possibleConditions.map((cond, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700"
                  >
                    <strong className="block text-slate-900">{cond.name}</strong>
                    <span className="text-xs text-slate-600">{cond.note}</span>
                  </li>
                ))}
              </ul>
            </FadeInStaggerItem>

            {/* Saran Perawatan Mandiri */}
            <FadeInStaggerItem>
              <h3 className="text-sm font-bold text-slate-900">
                Saran Perawatan Mandiri
              </h3>
              <ul className="mt-2 space-y-1.5">
                {outcome.selfCare.map((tip, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </FadeInStaggerItem>

            {/* Tanda Bahaya (Red Flags) */}
            <FadeInStaggerItem>
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-rose-900">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                  <span>Tanda Bahaya (Segera ke Dokter / IGD Bila Ada)</span>
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-rose-950 sm:text-sm">
                  {outcome.redFlags.map((flag, i) => (
                    <li key={i}>{flag}</li>
                  ))}
                </ul>
              </div>
            </FadeInStaggerItem>

            {/* Artikel Terkait */}
            {outcome.relatedArticleSlugs.length > 0 && (
              <FadeInStaggerItem>
                <div className="border-t border-slate-100 pt-4">
                  <p className="mb-2 text-xs font-bold uppercase text-slate-500">
                    Artikel Terkait
                  </p>
                  <div className="space-y-1.5">
                    {outcome.relatedArticleSlugs.map((slug) => {
                      const art = ARTICLES.find((a) => a.slug === slug);
                      if (!art) return null;
                      return (
                        <Link
                          key={art.slug}
                          to={`/artikel/${art.slug}`}
                          className="tactile-card flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm font-semibold text-teal-700 hover:bg-teal-50"
                        >
                          <span>{art.title}</span>
                          <ArrowRight className="h-4 w-4 shrink-0" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </FadeInStaggerItem>
            )}

            <FadeInStaggerItem>
              <button
                type="button"
                onClick={handleReset}
                className="tactile-btn inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Ulangi Cek Gejala</span>
              </button>
            </FadeInStaggerItem>
          </FadeInStagger>
        ) : (
          /* 2b. Pertanyaan Bertahap */
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-4 flex items-center justify-between">
              <button
                type="button"
                onClick={handleBack}
                className="tactile-btn inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Kembali</span>
              </button>
              <span className="text-xs font-semibold text-teal-700">
                {selectedComplaint.label} · Pertanyaan {nodeHistory.length}
              </span>
            </div>

            {currentNode && (
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {currentNode.question}
                </h2>
                {currentNode.helperText && (
                  <p className="mt-1.5 text-xs text-slate-500 sm:text-sm">
                    {currentNode.helperText}
                  </p>
                )}

                <div className="mt-5 space-y-2.5">
                  {currentNode.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(opt)}
                      className="tactile-card group flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-teal-500 hover:bg-teal-50/40"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900 group-hover:text-teal-700">
                          {opt.label}
                        </p>
                        {opt.description && (
                          <p className="mt-0.5 text-xs text-slate-500">
                            {opt.description}
                          </p>
                        )}
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-1 group-hover:text-teal-600" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </DirectionalStepContainer>
    </div>
  );
}
