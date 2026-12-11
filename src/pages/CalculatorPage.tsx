import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Droplets, Flame, History, Scale, Trash2 } from 'lucide-react';
import {
  ACTIVITY_LEVELS,
  calculateBmi,
  calculateCalories,
  calculateWaterIntake,
  type ActivityLevelKey,
  type WaterActivityIntensity,
} from '../utils/calculators';
import {
  addHistoryRecord,
  clearHistoryRecords,
  getHistoryRecords,
} from '../utils/historyStorage';
import type { HistoryRecord } from '../types/health';

type CalcTab = 'bmi' | 'kalori' | 'air';

const TABS: { id: CalcTab; label: string; icon: typeof Scale }[] = [
  { id: 'bmi', label: 'BMI', icon: Scale },
  { id: 'kalori', label: 'Kalori (BMR & TDEE)', icon: Flame },
  { id: 'air', label: 'Air Minum', icon: Droplets },
];

const TONE_BADGE: Record<'emerald' | 'amber' | 'rose', string> = {
  emerald: 'bg-emerald-100 text-emerald-800',
  amber: 'bg-amber-100 text-amber-800',
  rose: 'bg-rose-100 text-rose-800',
};

export function CalculatorPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const activeTab: CalcTab =
    tabParam === 'kalori' || tabParam === 'air' ? tabParam : 'bmi';

  // Form inputs
  const [weightKg, setWeightKg] = useState('62');
  const [heightCm, setHeightCm] = useState('168');
  const [age, setAge] = useState('27');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [activityLevel, setActivityLevel] =
    useState<ActivityLevelKey>('light');
  const [exerciseMinutes, setExerciseMinutes] = useState('30');
  const [waterIntensity, setWaterIntensity] =
    useState<WaterActivityIntensity>('sedang');

  // Local history (max 5 items)
  const [history, setHistory] = useState<HistoryRecord[]>(() =>
    getHistoryRecords()
  );

  // Validation
  const w = Number(weightKg);
  const h = Number(heightCm);
  const a = Number(age);
  const m = Number(exerciseMinutes);

  const weightError =
    !weightKg || Number.isNaN(w) || w < 20 || w > 250
      ? 'Berat badan harus antara 20–250 kg.'
      : null;
  const heightError =
    !heightCm || Number.isNaN(h) || h < 100 || h > 230
      ? 'Tinggi badan harus antara 100–230 cm.'
      : null;
  const ageError =
    !age || Number.isNaN(a) || a < 10 || a > 100
      ? 'Usia harus antara 10–100 tahun.'
      : null;
  const exerciseError =
    exerciseMinutes === '' || Number.isNaN(m) || m < 0 || m > 360
      ? 'Durasi olahraga antara 0–360 menit.'
      : null;

  const bmiResult =
    !weightError && !heightError ? calculateBmi(w, h) : null;
  const calorieResult =
    !weightError && !heightError && !ageError
      ? calculateCalories(w, h, a, gender, activityLevel)
      : null;
  const waterResult =
    !weightError && !exerciseError
      ? calculateWaterIntake(w, m, waterIntensity)
      : null;

  const handleCalculateSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (activeTab === 'bmi' && bmiResult) {
      setHistory(
        addHistoryRecord({
          type: 'bmi',
          title: `BMI: ${bmiResult.bmi} (${bmiResult.category})`,
          summary: `Berat ${w} kg, Tinggi ${h} cm`,
          badgeText: bmiResult.category,
          badgeTone: bmiResult.tone,
          details: {},
        })
      );
    } else if (activeTab === 'kalori' && calorieResult) {
      setHistory(
        addHistoryRecord({
          type: 'kalori',
          title: `Kalori: TDEE ${calorieResult.tdee.toLocaleString('id-ID')} kkal/hari`,
          summary: `BMR ${calorieResult.bmr.toLocaleString('id-ID')} kkal · ${calorieResult.activityLabel}`,
          badgeText: `${calorieResult.tdee} kkal`,
          badgeTone: 'teal',
          details: {},
        })
      );
    } else if (activeTab === 'air' && waterResult) {
      setHistory(
        addHistoryRecord({
          type: 'air',
          title: `Air Minum: ${waterResult.liters} Liter/hari`,
          summary: `Sekitar ${waterResult.glasses250ml} gelas (250 ml) · Berat ${w} kg`,
          badgeText: `${waterResult.glasses250ml} Gelas`,
          badgeTone: 'emerald',
          details: {},
        })
      );
    }
  };

  const handleClearHistory = () => {
    clearHistoryRecords();
    setHistory([]);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Kalkulator Kesehatan
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Pilih kalkulator, isi data Anda, lalu tekan Hitung Sekarang untuk
          mencatat hasilnya ke riwayat lokal.
        </p>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Jenis kalkulator"
        className="flex gap-2 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 no-scrollbar"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={activeTab === tab.id}
            onClick={() => setSearchParams({ tab: tab.id })}
            className={`flex flex-1 shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
              activeTab === tab.id
                ? 'bg-teal-600 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Split-View: Form + Result */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <form
          onSubmit={handleCalculateSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7"
        >
          {activeTab === 'bmi' && (
            <>
              <h2 className="text-base font-bold text-slate-900">
                Kalkulator BMI (Standar Asia-Pasifik)
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bmi-weight"
                    className="mb-1 block text-sm font-semibold text-slate-700"
                  >
                    Berat Badan (kg)
                  </label>
                  <input
                    id="bmi-weight"
                    type="number"
                    step="0.5"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold tabular-nums focus:border-teal-500 focus:outline-none"
                  />
                  {weightError && (
                    <p className="mt-1 text-xs text-rose-600">{weightError}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="bmi-height"
                    className="mb-1 block text-sm font-semibold text-slate-700"
                  >
                    Tinggi Badan (cm)
                  </label>
                  <input
                    id="bmi-height"
                    type="number"
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold tabular-nums focus:border-teal-500 focus:outline-none"
                  />
                  {heightError && (
                    <p className="mt-1 text-xs text-rose-600">{heightError}</p>
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === 'kalori' && (
            <>
              <h2 className="text-base font-bold text-slate-900">
                Kalkulator Kalori Harian (Mifflin-St Jeor)
              </h2>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`rounded-xl border px-3 py-2 text-sm font-semibold ${
                    gender === 'male'
                      ? 'border-teal-600 bg-teal-50 text-teal-800'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  Laki-laki
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`rounded-xl border px-3 py-2 text-sm font-semibold ${
                    gender === 'female'
                      ? 'border-teal-600 bg-teal-50 text-teal-800'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  Perempuan
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="cal-age"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Usia (tahun)
                  </label>
                  <input
                    id="cal-age"
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold tabular-nums focus:border-teal-500 focus:outline-none"
                  />
                  {ageError && (
                    <p className="mt-1 text-xs text-rose-600">{ageError}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="cal-weight"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Berat (kg)
                  </label>
                  <input
                    id="cal-weight"
                    type="number"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold tabular-nums focus:border-teal-500 focus:outline-none"
                  />
                  {weightError && (
                    <p className="mt-1 text-xs text-rose-600">{weightError}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="cal-height"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Tinggi (cm)
                  </label>
                  <input
                    id="cal-height"
                    type="number"
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold tabular-nums focus:border-teal-500 focus:outline-none"
                  />
                  {heightError && (
                    <p className="mt-1 text-xs text-rose-600">{heightError}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="cal-activity"
                  className="mb-1 block text-sm font-semibold text-slate-700"
                >
                  Tingkat Aktivitas
                </label>
                <select
                  id="cal-activity"
                  value={activityLevel}
                  onChange={(e) =>
                    setActivityLevel(e.target.value as ActivityLevelKey)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-teal-500 focus:outline-none"
                >
                  {ACTIVITY_LEVELS.map((lvl) => (
                    <option key={lvl.key} value={lvl.key}>
                      {lvl.label}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          {activeTab === 'air' && (
            <>
              <h2 className="text-base font-bold text-slate-900">
                Kalkulator Kebutuhan Air Minum
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="water-weight"
                    className="mb-1 block text-sm font-semibold text-slate-700"
                  >
                    Berat Badan (kg)
                  </label>
                  <input
                    id="water-weight"
                    type="number"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold tabular-nums focus:border-teal-500 focus:outline-none"
                  />
                  {weightError && (
                    <p className="mt-1 text-xs text-rose-600">{weightError}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="water-minutes"
                    className="mb-1 block text-sm font-semibold text-slate-700"
                  >
                    Olahraga / Hari (menit)
                  </label>
                  <input
                    id="water-minutes"
                    type="number"
                    value={exerciseMinutes}
                    onChange={(e) => setExerciseMinutes(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold tabular-nums focus:border-teal-500 focus:outline-none"
                  />
                  {exerciseError && (
                    <p className="mt-1 text-xs text-rose-600">{exerciseError}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="water-intensity"
                  className="mb-1 block text-sm font-semibold text-slate-700"
                >
                  Intensitas Aktivitas
                </label>
                <select
                  id="water-intensity"
                  value={waterIntensity}
                  onChange={(e) =>
                    setWaterIntensity(e.target.value as WaterActivityIntensity)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-teal-500 focus:outline-none"
                >
                  <option value="rendah">Ringan (Ruang AC / Santai)</option>
                  <option value="sedang">Sedang (Jalan / Joging)</option>
                  <option value="tinggi">Tinggi (Cuaca Panas / Lari)</option>
                </select>
              </div>
            </>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-teal-700"
          >
            Hitung Sekarang
          </button>
        </form>

        {/* Right: Result Card */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          {activeTab === 'bmi' &&
            (bmiResult ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Angka BMI
                    </p>
                    <p className="text-4xl font-extrabold tabular-nums text-slate-900">
                      {bmiResult.bmi}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      TONE_BADGE[bmiResult.tone]
                    }`}
                  >
                    {bmiResult.category}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  {bmiResult.description}
                </p>
                <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                  Berat badan ideal:{' '}
                  <strong className="text-slate-900">
                    {bmiResult.idealWeightRange.min}–
                    {bmiResult.idealWeightRange.max} kg
                  </strong>
                </p>
                <Link
                  to="/artikel/mengenal-bmi-asia-pasifik-dan-risiko-metabolik"
                  className="block text-xs font-semibold text-teal-600 hover:underline"
                >
                  Baca tentang standar BMI Asia-Pasifik →
                </Link>
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                Masukkan berat dan tinggi badan yang valid.
              </p>
            ))}

          {activeTab === 'kalori' &&
            (calorieResult ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-400">
                    Kebutuhan Kalori Harian (TDEE)
                  </p>
                  <p className="mt-1 text-3xl font-extrabold tabular-nums text-slate-900">
                    {calorieResult.tdee.toLocaleString('id-ID')}{' '}
                    <span className="text-sm font-semibold text-slate-500">
                      kkal/hari
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    BMR saat istirahat:{' '}
                    <strong>{calorieResult.bmr.toLocaleString('id-ID')} kkal</strong>
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-amber-50 p-3">
                    <p className="font-semibold text-amber-800">Defisit Ringan</p>
                    <p className="mt-0.5 text-base font-bold text-slate-900">
                      {calorieResult.mildDeficit.toLocaleString('id-ID')} kkal
                    </p>
                  </div>
                  <div className="rounded-xl bg-emerald-50 p-3">
                    <p className="font-semibold text-emerald-800">Surplus Ringan</p>
                    <p className="mt-0.5 text-base font-bold text-slate-900">
                      {calorieResult.mildSurplus.toLocaleString('id-ID')} kkal
                    </p>
                  </div>
                </div>
                <Link
                  to="/artikel/panduan-isi-piringku-nutrisi-harian"
                  className="block text-xs font-semibold text-teal-600 hover:underline"
                >
                  Lihat panduan porsi makan "Isi Piringku" →
                </Link>
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                Lengkapi usia, berat, dan tinggi badan yang valid.
              </p>
            ))}

          {activeTab === 'air' &&
            (waterResult ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-400">
                    Target Air Minum Harian
                  </p>
                  <p className="mt-1 text-3xl font-extrabold tabular-nums text-teal-600">
                    {waterResult.liters}{' '}
                    <span className="text-base font-bold text-slate-700">
                      Liter/hari
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Setara sekitar{' '}
                    <strong>{waterResult.glasses250ml} gelas</strong> (250 ml)
                  </p>
                </div>
                <p className="rounded-xl bg-sky-50 p-3 text-xs leading-relaxed text-sky-900">
                  {waterResult.note}
                </p>
                <Link
                  to="/artikel/hidrasi-optimal-tanda-tubuh-kurang-cairan"
                  className="block text-xs font-semibold text-teal-600 hover:underline"
                >
                  Kenali tanda tubuh kurang cairan →
                </Link>
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                Masukkan berat badan dan durasi olahraga yang valid.
              </p>
            ))}
        </aside>
      </div>

      {/* Compact Inline Local History Panel */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <History className="h-4 w-4 text-teal-600" />
            <span>Riwayat Terakhir di Browser Anda</span>
          </h2>
          {history.length > 0 && (
            <button
              type="button"
              onClick={handleClearHistory}
              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Hapus Semua</span>
            </button>
          )}
        </div>

        {history.length > 0 ? (
          <ul className="mt-3 divide-y divide-slate-100 text-sm">
            {history.map((item) => (
              <li
                key={item.id}
                className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-semibold text-slate-900">{item.title}</p>
                  <p className="text-xs text-slate-500">{item.summary}</p>
                </div>
                <time className="text-xs text-slate-400">
                  {new Date(item.createdAt).toLocaleString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </time>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-xs text-slate-500">
            Belum ada riwayat. Klik tombol <strong>Hitung Sekarang</strong> di
            atas untuk menyimpan hasil secara otomatis di browser ini.
          </p>
        )}
      </section>
    </div>
  );
}
