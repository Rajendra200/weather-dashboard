import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { Unit } from '../types';

interface HeaderControlsProps {
  isDark: boolean;
  toggleDarkMode: () => void;
  unit: Unit;
  toggleUnit: () => void;
  mounted: boolean;
}

export default function HeaderControls({ isDark, toggleDarkMode, unit, toggleUnit, mounted }: HeaderControlsProps) {
  if (!mounted) return null;

  return (
    <div className="absolute top-6 right-6 flex items-center gap-4">
      <button
        onClick={toggleUnit}
        className="px-3 py-1.5 rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-md border border-white/30 dark:border-white/10 text-gray-800 dark:text-white font-semibold hover:bg-white/40 dark:hover:bg-black/40 transition-colors"
        aria-label="Toggle Temperature Unit"
      >
        {unit === 'metric' ? '°C' : '°F'}
      </button>

      <button
        onClick={toggleDarkMode}
        className="p-2 rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-md border border-white/30 dark:border-white/10 text-gray-800 dark:text-white hover:bg-white/40 dark:hover:bg-black/40 transition-colors"
        aria-label="Toggle Dark Mode"
      >
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </div>
  );
}