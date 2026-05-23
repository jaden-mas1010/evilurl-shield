export type ScanHistoryItem = {
  domain: string;
  score: number;
  level: string;
  time: string;
};

const KEY = "evilurl_history";

export function saveScan(item: ScanHistoryItem) {
  const existing = getHistory();

  const updated = [item, ...existing].slice(0, 20); // keep last 20 scans

  localStorage.setItem(KEY, JSON.stringify(updated));
}

export function getHistory(): ScanHistoryItem[] {
  const data = localStorage.getItem(KEY);
  if (!data) return [];

  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function clearHistory() {
  localStorage.removeItem(KEY);
}