export interface BmiResult {
  bmi: number;
  category: string;
  tone: 'emerald' | 'amber' | 'rose';
  description: string;
  idealWeightRange: { min: number; max: number };
}

/**
 * BMI calculation using Asia-Pacific classification standard.
 */
export function calculateBmi(weightKg: number, heightCm: number): BmiResult {
  const heightM = heightCm / 100;
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));

  const idealWeightRange = {
    min: Math.round(18.5 * heightM * heightM),
    max: Math.round(22.9 * heightM * heightM),
  };

  if (bmi < 18.5) {
    return {
      bmi,
      category: 'Berat Badan Kurang',
      tone: 'amber',
      description:
        'Indeks massa tubuh berada di bawah batas normal. Perbanyak asupan makanan bergizi seimbang.',
      idealWeightRange,
    };
  }

  if (bmi <= 22.9) {
    return {
      bmi,
      category: 'Ideal (Normal)',
      tone: 'emerald',
      description:
        'Berat badan Anda berada dalam rentang ideal (standar Asia-Pasifik). Pertahankan pola makan dan olahraga rutin.',
      idealWeightRange,
    };
  }

  if (bmi <= 24.9) {
    return {
      bmi,
      category: 'Berlebih (Overweight)',
      tone: 'amber',
      description:
        'Berat badan mulai memasuki kategori berlebih. Atur porsi makan dan tingkatkan aktivitas fisik.',
      idealWeightRange,
    };
  }

  return {
    bmi,
    category: 'Obesitas',
    tone: 'rose',
    description:
      'Risiko gangguan metabolik meningkat. Disarankan mengatur defisit kalori terukur dan berkonsultasi dengan tenaga kesehatan.',
    idealWeightRange,
  };
}

export type ActivityLevelKey =
  | 'sedentary'
  | 'light'
  | 'moderate'
  | 'active';

export const ACTIVITY_LEVELS: {
  key: ActivityLevelKey;
  label: string;
  multiplier: number;
}[] = [
  { key: 'sedentary', label: 'Jarang Olahraga (Kerja Meja)', multiplier: 1.2 },
  { key: 'light', label: 'Ringan (1–3 hari/minggu)', multiplier: 1.375 },
  { key: 'moderate', label: 'Sedang (3–5 hari/minggu)', multiplier: 1.55 },
  { key: 'active', label: 'Berat (6–7 hari/minggu)', multiplier: 1.725 },
];

export interface CalorieResult {
  bmr: number;
  tdee: number;
  mildDeficit: number;
  mildSurplus: number;
  activityLabel: string;
}

/**
 * Mifflin-St Jeor equation for BMR & TDEE.
 */
export function calculateCalories(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: 'male' | 'female',
  activityKey: ActivityLevelKey
): CalorieResult {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  const bmr = Math.round(gender === 'male' ? base + 5 : base - 161);
  const activity =
    ACTIVITY_LEVELS.find((item) => item.key === activityKey) ?? ACTIVITY_LEVELS[1];
  const tdee = Math.round(bmr * activity.multiplier);

  return {
    bmr,
    tdee,
    mildDeficit: Math.max(1200, tdee - 400),
    mildSurplus: tdee + 350,
    activityLabel: activity.label,
  };
}

export type WaterActivityIntensity = 'rendah' | 'sedang' | 'tinggi';

export interface WaterResult {
  liters: number;
  milliliters: number;
  glasses250ml: number;
  note: string;
}

export function calculateWaterIntake(
  weightKg: number,
  exerciseMinutesPerDay: number,
  intensity: WaterActivityIntensity
): WaterResult {
  const baseMl = weightKg * 35;
  const intensityFactor =
    intensity === 'tinggi' ? 12 : intensity === 'sedang' ? 9 : 6;
  const exerciseMl = Math.max(0, exerciseMinutesPerDay) * intensityFactor;
  const totalMl = Math.round((baseMl + exerciseMl) / 50) * 50;
  const liters = Number((totalMl / 1000).toFixed(2));
  const glasses250ml = Math.ceil(totalMl / 250);

  return {
    liters,
    milliliters: totalMl,
    glasses250ml,
    note: 'Minumlah bertahap sepanjang hari, terutama saat bangun tidur, sebelum makan, dan setelah beraktivitas.',
  };
}
