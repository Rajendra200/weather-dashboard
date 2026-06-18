"use client";

import React, { useState, useEffect } from "react";
import { fetchWeather } from "../lib/weatherApi";
import { WeatherData, Unit } from "../types";
import { useSearchHistory } from "../hooks/useSearchHistory";
import { useDarkMode } from "../hooks/useDarkMode";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import SearchHistory from "../components/SearchHistory";
import HeaderControls from "../components/HeaderControls";
import { CloudRain, AlertCircle, Loader2 } from "lucide-react";

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<Unit>("metric");
  
  const { history, addToHistory, clearHistory, mounted: historyMounted } = useSearchHistory();
  const { isDark, toggleDarkMode, mounted: themeMounted } = useDarkMode();

  // Handle Fetching
  const handleSearch = async (city: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(city, unit);
      setWeather(data);
      addToHistory(data.name); // Store formatted valid name from API
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Refetch when unit changes if we already have a city loaded
  useEffect(() => {
    if (weather) {
      handleSearch(weather.name);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit]);

  const toggleUnit = () => {
    setUnit((prev) => (prev === "metric" ? "imperial" : "metric"));
  };

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-blue-200 via-indigo-200 to-purple-200 dark:from-slate-900 dark:via-purple-950 dark:to-slate-900 transition-colors duration-500 overflow-hidden">
      
      {/* Background Decorators */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-400/30 dark:bg-blue-600/20 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-overlay"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-400/30 dark:bg-purple-600/20 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-overlay"></div>
      </div>

      <HeaderControls 
        isDark={isDark} 
        toggleDarkMode={toggleDarkMode} 
        unit={unit} 
        toggleUnit={toggleUnit}
        mounted={themeMounted}
      />

      <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
        
        <div className="flex items-center gap-3 mb-10">
          <CloudRain size={40} className="text-blue-500 dark:text-blue-400" />
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
            Weather<span className="font-light text-gray-700 dark:text-gray-300">Dash</span>
          </h1>
        </div>

        <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        
        <SearchHistory 
          history={history} 
          onSelect={handleSearch} 
          onClear={clearHistory}
          mounted={historyMounted}
        />

        <div className="w-full min-h-[400px] flex items-center justify-center relative">
          {isLoading && (
            <div className="flex flex-col items-center text-blue-500 dark:text-blue-400 animate-pulse">
              <Loader2 size={48} className="animate-spin mb-4" />
              <p className="font-medium">Fetching atmosphere data...</p>
            </div>
          )}

          {error && !isLoading && (
            <div className="w-full max-w-md p-6 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 flex flex-col items-center text-center backdrop-blur-md">
              <AlertCircle size={40} className="text-red-500 mb-3" />
              <h3 className="text-lg font-bold text-red-800 dark:text-red-400 mb-1">Search Failed</h3>
              <p className="text-red-600 dark:text-red-300 text-sm">{error}</p>
            </div>
          )}

          {weather && !isLoading && !error && (
            <WeatherCard data={weather} unit={unit} />
          )}

          {!weather && !isLoading && !error && (
            <div className="text-center text-gray-500 dark:text-gray-400 opacity-70">
              <p>Enter a city name above to get started.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}