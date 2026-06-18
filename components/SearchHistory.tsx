import React from 'react';
import { Clock, X } from 'lucide-react';

interface SearchHistoryProps {
  history: string[];
  onSelect: (city: string) => void;
  onClear: () => void;
  mounted: boolean;
}

export default function SearchHistory({ history, onSelect, onClear, mounted }: SearchHistoryProps) {
  if (!mounted || history.length === 0) return null;

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <div className="flex items-center justify-between mb-3 text-sm text-gray-700 dark:text-gray-300">
        <div className="flex items-center gap-2">
          <Clock size={16} />
          <span>Recent Searches</span>
        </div>
        <button 
          onClick={onClear}
          className="text-xs hover:text-red-500 transition-colors flex items-center gap-1"
        >
          <X size={14} /> Clear
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {history.map((city) => (
          <button
            key={city}
            onClick={() => onSelect(city)}
            className="px-4 py-1.5 rounded-full text-sm font-medium bg-white/30 dark:bg-black/30 hover:bg-white/50 dark:hover:bg-black/50 backdrop-blur-sm border border-white/20 transition-all text-gray-800 dark:text-gray-200"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}