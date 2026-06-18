import { useState, useEffect } from 'react';

const HISTORY_KEY = 'weather_search_history';
const MAX_HISTORY = 10;

export function useSearchHistory() {
  const [history, setHistory] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(HISTORY_KEY);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse search history', e);
      }
    }
  }, []);

  const addToHistory = (city: string) => {
    const trimmedCity = city.trim();
    if (!trimmedCity) return;

    setHistory((prev) => {
      // Remove duplicates (case-insensitive) and keep recent at top
      const filtered = prev.filter(c => c.toLowerCase() !== trimmedCity.toLowerCase());
      const newHistory = [trimmedCity, ...filtered].slice(0, MAX_HISTORY);
      
      localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
      return newHistory;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(HISTORY_KEY);
  };

  return { history, addToHistory, clearHistory, mounted };
}