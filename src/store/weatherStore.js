import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { fetchCompleteWeatherData } from '../services/weatherAPI';
import { searchCitiesByCoordinates } from '../services/geocodingAPI';
import { DEFAULT_LOCATION, STORAGE_KEYS, ERROR_MESSAGES } from '../utils/constants';

const useWeatherStore = create(
  persist(
    (set, get) => ({
      // State
      currentWeather: null,
      forecastData: null,
      locations: [],
      selectedLocation: null,
      loading: false,
      error: null,
      lastUpdated: null,

      // Actions
      fetchCurrentWeather: async (latitude, longitude) => {
        set({ loading: true, error: null });
        
        try {
          const data = await fetchCompleteWeatherData(latitude, longitude);
          
          set({
            currentWeather: data.current,
            forecastData: data.daily,
            loading: false,
            lastUpdated: Date.now(),
          });
          
          return data;
        } catch (error) {
          set({
            loading: false,
            error: error.message || ERROR_MESSAGES.WEATHER_DATA_ERROR,
          });
          throw error;
        }
      },

      fetchForecast: async (latitude, longitude, days = 7) => {
        set({ loading: true, error: null });
        
        try {
          const data = await fetchCompleteWeatherData(latitude, longitude, days);
          
          set({
            forecastData: data.daily,
            loading: false,
            lastUpdated: Date.now(),
          });
          
          return data;
        } catch (error) {
          set({
            loading: false,
            error: error.message || ERROR_MESSAGES.WEATHER_DATA_ERROR,
          });
          throw error;
        }
      },

      switchLocation: async (location) => {
        set({ loading: true, error: null });
        
        try {
          const data = await fetchCompleteWeatherData(
            location.latitude,
            location.longitude
          );
          
          set({
            selectedLocation: location,
            currentWeather: data.current,
            forecastData: data.daily,
            loading: false,
            lastUpdated: Date.now(),
          });
          
          // Save as last location
          localStorage.setItem(
            STORAGE_KEYS.LAST_LOCATION,
            JSON.stringify(location)
          );
          
          return data;
        } catch (error) {
          set({
            loading: false,
            error: error.message || ERROR_MESSAGES.WEATHER_DATA_ERROR,
          });
          throw error;
        }
      },

      saveLocation: (location) => {
        const { locations } = get();
        
        // Check if location already exists
        const exists = locations.some(
          (loc) =>
            loc.latitude === location.latitude &&
            loc.longitude === location.longitude
        );
        
        if (exists) {
          return { success: false, message: 'Location already saved' };
        }
        
        // Limit to 10 saved locations
        const updatedLocations = [...locations, location].slice(0, 10);
        
        set({ locations: updatedLocations });
        
        return { success: true, message: 'Location saved successfully' };
      },

      deleteLocation: (locationId) => {
        const { locations, selectedLocation } = get();
        
        const updatedLocations = locations.filter(
          (loc) => loc.id !== locationId
        );
        
        set({ locations: updatedLocations });
        
        // If deleted location was selected, switch to default
        if (selectedLocation?.id === locationId) {
          set({ selectedLocation: null });
        }
        
        return { success: true, message: 'Location deleted successfully' };
      },

      setCurrentLocation: async () => {
        set({ loading: true, error: null });
        
        try {
          if (!navigator.geolocation) {
            throw new Error(ERROR_MESSAGES.GEOLOCATION_ERROR);
          }
          
          const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
              resolve,
              reject,
              {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0,
              }
            );
          });
          
          const { latitude, longitude } = position.coords;
          
          // Get city name from coordinates
          const geocodingData = await searchCitiesByCoordinates(
            latitude,
            longitude
          );
          
          const location =
            geocodingData?.results?.[0] || {
              name: 'Current Location',
              latitude,
              longitude,
              country: '',
            };
          
          // Fetch weather data
          const weatherData = await fetchCompleteWeatherData(
            latitude,
            longitude
          );
          
          set({
            selectedLocation: location,
            currentWeather: weatherData.current,
            forecastData: weatherData.daily,
            loading: false,
            lastUpdated: Date.now(),
          });
          
          return location;
        } catch (error) {
          set({
            loading: false,
            error:
              error.message === 'User denied Geolocation'
                ? ERROR_MESSAGES.PERMISSION_DENIED
                : error.message || ERROR_MESSAGES.GEOLOCATION_ERROR,
          });
          throw error;
        }
      },

      clearError: () => {
        set({ error: null });
      },

      reset: () => {
        set({
          currentWeather: null,
          forecastData: null,
          selectedLocation: null,
          loading: false,
          error: null,
          lastUpdated: null,
        });
      },
    }),
    {
      name: STORAGE_KEYS.SAVED_LOCATIONS,
      partialize: (state) => ({
        locations: state.locations,
        selectedLocation: state.selectedLocation,
      }),
    }
  )
);

export default useWeatherStore;
