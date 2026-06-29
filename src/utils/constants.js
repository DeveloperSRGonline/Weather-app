// API URLs
export const API_BASE_URL = import.meta.env.VITE_OPEN_METEO_API_URL || 'https://api.open-meteo.com';
export const GEOCODING_API_URL = import.meta.env.VITE_GEOCODING_API_URL || 'https://geocoding-api.open-meteo.com';

// API Endpoints
export const WEATHER_ENDPOINT = '/v1/forecast';
export const GEOCODING_ENDPOINT = '/v1/search';

// Cache durations (in milliseconds)
export const CACHE_DURATION = {
  SHORT: 5 * 60 * 1000, // 5 minutes
  MEDIUM: 15 * 60 * 1000, // 15 minutes
  LONG: 60 * 60 * 1000, // 1 hour
  VERY_LONG: 24 * 60 * 60 * 1000, // 24 hours
};

// Weather API parameters
export const WEATHER_PARAMS = {
  current: [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'is_day',
    'precipitation',
    'rain',
    'showers',
    'snowfall',
    'weather_code',
    'cloud_cover',
    'pressure_msl',
    'surface_pressure',
    'wind_speed_10m',
    'wind_direction_10m',
    'wind_gusts_10m',
  ],
  daily: [
    'weather_code',
    'temperature_2m_max',
    'temperature_2m_min',
    'apparent_temperature_max',
    'apparent_temperature_min',
    'sunrise',
    'sunset',
    'daylight_duration',
    'sunshine_duration',
    'uv_index_max',
    'precipitation_sum',
    'rain_sum',
    'showers_sum',
    'snowfall_sum',
    'precipitation_hours',
    'wind_speed_10m_max',
    'wind_gusts_10m_max',
    'wind_direction_10m_dominant',
  ],
  hourly: [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'precipitation_probability',
    'weather_code',
  ],
  timezone: 'auto',
};

// Geocoding parameters
export const GEOCODING_PARAMS = {
  count: 5,
  language: 'en',
  format: 'json',
};

// Storage keys
export const STORAGE_KEYS = {
  SAVED_LOCATIONS: 'weather_app_saved_locations',
  LAST_LOCATION: 'weather_app_last_location',
  THEME: 'weather_app_theme',
  UNITS: 'weather_app_units',
};

// Default values
export const DEFAULT_LOCATION = {
  name: 'Gondia',
  latitude: 21.4667,
  longitude: 80.1833,
  country: 'India',
};

export const DEFAULT_UNITS = {
  temperature: 'celsius',
  wind: 'kmh',
  pressure: 'hPa',
  visibility: 'km',
  precipitation: 'mm',
};

export const DEFAULT_THEME = 'light';

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  LOCATION_NOT_FOUND: 'Location not found. Please try another search.',
  WEATHER_DATA_ERROR: 'Failed to fetch weather data. Please try again.',
  GEOLOCATION_ERROR: 'Unable to get your location. Please enable location services.',
  PERMISSION_DENIED: 'Location permission denied. Please enable it in your browser settings.',
  TIMEOUT: 'Request timed out. Please try again.',
  UNKNOWN: 'An unexpected error occurred. Please try again.',
};

// Success messages
export const SUCCESS_MESSAGES = {
  LOCATION_SAVED: 'Location saved successfully',
  LOCATION_DELETED: 'Location deleted successfully',
  LOCATION_UPDATED: 'Location updated successfully',
};

// Debounce times (in milliseconds)
export const DEBOUNCE_TIMES = {
  SEARCH: 300,
  API_CALL: 500,
  INPUT: 200,
};

// Animation durations (in milliseconds)
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
};

// Breakpoints (in pixels)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
};
