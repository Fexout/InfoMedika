import type { HistoryRecord } from '../types/health';

const STORAGE_KEY = 'infomedika_history_v1';
const MAX_HISTORY_ITEMS = 5;

export function getHistoryRecords(): HistoryRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_HISTORY_ITEMS) : [];
  } catch {
    return [];
  }
}

export function addHistoryRecord(
  record: Omit<HistoryRecord, 'id' | 'createdAt'>
): HistoryRecord[] {
  const existing = getHistoryRecords();
  const nextRecord: HistoryRecord = {
    ...record,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  };
  const updated = [nextRecord, ...existing].slice(0, MAX_HISTORY_ITEMS);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function clearHistoryRecords(): void {
  localStorage.removeItem(STORAGE_KEY);
}
