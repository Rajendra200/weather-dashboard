import React from 'react';
import { WeatherData, Unit } from '../types';
import { Droplets, Wind, Thermometer, Clock } from 'lucide-react';

interface WeatherCardProps {
  data: WeatherData;
  unit: Unit;
}

export default function WeatherCard({ data, unit }: WeatherCardProps) {
  const { name, sys, main, weather, wind, dt } = data;
  const weatherDetails = weather[0];
  const symbol = unit === 'metric' ? '°C' : '°F';
  const speedUnit = unit === 'metric' ? 'm/s' : 'mph';
  
  // Format the date using local string
  const lastUpdated = new Date(dt * 1000).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <div className="w-full max-w-md mx-auto rounded-3xl p-8 bg-white/30 dark:bg-black/30 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-2xl transition-all duration-300">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            {name}, {sys.country}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 capitalize text-lg">
            {weatherDetails.description}
          </p>
        </div>
        <img
          src={`https://openweathermap.org/img/wn/${weatherDetails.icon}@2x.png`}
          alt={weatherDetails.description}
          className="w-20 h-20 drop-shadow-lg"
        />
      </div>

      <div className="flex items-center justify-center py-6">
        <span className="text-7xl font-extrabold text-gray-900 dark:text-white tracking-tighter">
          {Math.round(main.temp)}{symbol}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/40 dark:bg-black/40 border border-white/20">
          <Thermometer className="text-orange-500" size={24} />
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Feels Like</p>
            <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              {Math.round(main.feels_like)}{symbol}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/40 dark:bg-black/40 border border-white/20">
          <Droplets className="text-blue-500" size={24} />
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Humidity</p>
            <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              {main.humidity}%
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/40 dark:bg-black/40 border border-white/20 col-span-2">
          <Wind className="text-teal-500" size={24} />
          <div className="flex-1 flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Wind Speed</p>
              <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                {wind.speed} {speedUnit}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400">
        <Clock size={14} />
        <span>Last updated: {lastUpdated}</span>
      </div>
    </div>
  );
}