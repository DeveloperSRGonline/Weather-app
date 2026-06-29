// Input validation helpers

export const isValidLatitude = (lat) => {
  if (lat === null || lat === undefined || isNaN(lat)) return false;
  return lat >= -90 && lat <= 90;
};

export const isValidLongitude = (lon) => {
  if (lon === null || lon === undefined || isNaN(lon)) return false;
  return lon >= -180 && lon <= 180;
};

export const isValidCoordinates = (lat, lon) => {
  return isValidLatitude(lat) && isValidLongitude(lon);
};

export const isValidTemperature = (temp) => {
  if (temp === null || temp === undefined || isNaN(temp)) return false;
  return temp >= -273.15 && temp <= 100; // Reasonable temperature range in Celsius
};

export const isValidHumidity = (humidity) => {
  if (humidity === null || humidity === undefined || isNaN(humidity)) return false;
  return humidity >= 0 && humidity <= 100;
};

export const isValidWindSpeed = (speed) => {
  if (speed === null || speed === undefined || isNaN(speed)) return false;
  return speed >= 0 && speed <= 500; // Reasonable wind speed range in km/h
};

export const isValidPressure = (pressure) => {
  if (pressure === null || pressure === undefined || isNaN(pressure)) return false;
  return pressure >= 800 && pressure <= 1200; // Reasonable pressure range in hPa
};

export const isValidUVIndex = (uvIndex) => {
  if (uvIndex === null || uvIndex === undefined || isNaN(uvIndex)) return false;
  return uvIndex >= 0 && uvIndex <= 20;
};

export const isValidDate = (date) => {
  if (!date) return false;
  const dateObj = new Date(date);
  return !isNaN(dateObj.getTime());
};

export const isValidWeatherCode = (code) => {
  if (code === null || code === undefined || isNaN(code)) return false;
  return code >= 0 && code <= 99;
};

export const isValidString = (str, minLength = 0, maxLength = Infinity) => {
  if (str === null || str === undefined) return false;
  if (typeof str !== 'string') return false;
  return str.length >= minLength && str.length <= maxLength;
};

export const isValidEmail = (email) => {
  if (!isValidString(email)) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidUrl = (url) => {
  if (!isValidString(url)) return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const sanitizeInput = (input) => {
  if (input === null || input === undefined) return '';
  if (typeof input !== 'string') return String(input);
  
  // Remove potentially dangerous characters
  return input
    .replace(/[<>]/g, '')
    .trim();
};

export const validateLocation = (location) => {
  const errors = [];
  
  if (!location) {
    errors.push('Location is required');
    return { isValid: false, errors };
  }
  
  if (!isValidString(location.name, 1, 100)) {
    errors.push('Location name must be between 1 and 100 characters');
  }
  
  if (!isValidCoordinates(location.latitude, location.longitude)) {
    errors.push('Invalid coordinates');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateSearchQuery = (query) => {
  const errors = [];
  
  if (!isValidString(query, 1, 100)) {
    errors.push('Search query must be between 1 and 100 characters');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const isEmpty = (value) => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
};

export const isNotEmpty = (value) => {
  return !isEmpty(value);
};
