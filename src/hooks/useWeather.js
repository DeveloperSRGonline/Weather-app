import { useEffect } from 'react';
import useWeatherStore from '../store/weatherStore';

export const useWeather = () => {
  const {
    currentWeather,
    forecastData,
    selectedLocation,
    loading,
    error,
    lastUpdated,
    fetchCurrentWeather,
    fetchForecast,
    switchLocation,
    clearError,
  } = useWeatherStore();

  const refreshWeather = async () => {
    if (selectedLocation) {
      await switchLocation(selectedLocation);
    }
  };

  const loadWeatherForLocation = async (latitude, longitude) => {
    await fetchCurrentWeather(latitude, longitude);
  };

  return {
    currentWeather,
    forecastData,
    selectedLocation,
    loading,
    error,
    lastUpdated,
    fetchCurrentWeather,
    fetchForecast,
    switchLocation,
    refreshWeather,
    loadWeatherForLocation,
    clearError,
  };
};
