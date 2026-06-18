import { WeatherData, ApiError, Unit } from '../types';

const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export async function fetchWeather(city: string, unit: Unit = 'metric'): Promise<WeatherData> {
  if (!API_KEY) {
    throw new Error('API key is missing. Please check your environment variables.');
  }

  if (!city.trim()) {
    throw new Error('City name cannot be empty.');
  }

  try {
    const response = await fetch(`${BASE_URL}?q=${encodeURIComponent(city)}&units=${unit}&appid=${API_KEY}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error((data as ApiError).message || 'Failed to fetch weather data.');
    }

    return data as WeatherData;
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('An unexpected network error occurred.');
  }
}