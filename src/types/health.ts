export type ArticleCategory =
  | 'Nutrisi'
  | 'Gaya Hidup'
  | 'Pertolongan Pertama'
  | 'Penyakit Umum';

export interface ArticleSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  tip?: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  readingTimeMinutes: number;
  author: string;
  reviewer: string;
  updatedAt: string;
  accentColor: 'teal' | 'sky' | 'amber' | 'rose' | 'emerald';
  sources: { name: string; detail: string }[];
  sections: ArticleSection[];
  relatedSlugs: string[];
}

export interface SymptomOption {
  label: string;
  description?: string;
  nextNodeId?: string;
  outcomeId?: string;
}

export interface SymptomNode {
  id: string;
  question: string;
  helperText?: string;
  options: SymptomOption[];
}

export interface SymptomOutcome {
  id: string;
  title: string;
  urgency: 'ringan' | 'perhatian' | 'segera';
  summary: string;
  possibleConditions: { name: string; note: string }[];
  selfCare: string[];
  redFlags: string[];
  relatedArticleSlugs: string[];
  source: string;
}

export interface SymptomComplaint {
  id: string;
  label: string;
  subtitle: string;
  iconName: 'thermometer' | 'brain' | 'stomach' | 'wind' | 'battery';
  startNodeId: string;
}

export interface SymptomTreeData {
  complaints: SymptomComplaint[];
  nodes: Record<string, SymptomNode>;
  outcomes: Record<string, SymptomOutcome>;
}

export type HistoryType = 'bmi' | 'kalori' | 'air' | 'gejala';

export interface HistoryRecord {
  id: string;
  type: HistoryType;
  title: string;
  summary: string;
  badgeText: string;
  badgeTone: 'emerald' | 'amber' | 'rose' | 'teal';
  details: Record<string, string | number>;
  createdAt: string;
}

export interface CalculatorPrefill {
  weightKg?: number;
  heightCm?: number;
  age?: number;
  gender?: 'male' | 'female';
}
