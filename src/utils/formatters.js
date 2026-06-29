// Temperature formatters
export const formatTemperature = (temp, unit = 'celsius') => {
  if (temp === null || temp === undefined) return '--';
  
  const roundedTemp = Math.round(temp);
  
  if (unit === 'celsius') {
    return `${roundedTemp}°C`;
  } else if (unit === 'fahrenheit') {
    return `${roundedTemp}°F`;
  }
  
  return `${roundedTemp}°`;
};

export const celsiusToFahrenheit = (celsius) => {
  if (celsius === null || celsius === undefined) return null;
  return (celsius * 9) / 5 + 32;
};

export const fahrenheitToCelsius = (fahrenheit) => {
  if (fahrenheit === null || fahrenheit === undefined) return null;
  return ((fahrenheit - 32) * 5) / 9;
};

// Date and time formatters
export const formatDate = (date, format = 'long') => {
  if (!date) return '--';
  
  const dateObj = new Date(date);
  
  if (isNaN(dateObj.getTime())) return '--';
  
  const options = {
    long: {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    },
    short: {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    },
    day: {
      weekday: 'long',
    },
    numeric: {
      month: 'numeric',
      day: 'numeric',
      year: 'numeric',
    },
  };
  
  return dateObj.toLocaleDateString('en-US', options[format] || options.long);
};

export const formatTime = (date, format = '12h') => {
  if (!date) return '--';
  
  const dateObj = new Date(date);
  
  if (isNaN(dateObj.getTime())) return '--';
  
  const options = {
    '12h': {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    },
    '24h': {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    },
  };
  
  return dateObj.toLocaleTimeString('en-US', options[format] || options['12h']);
};

export const formatDateTime = (date, format = 'long') => {
  if (!date) return '--';
  
  const dateObj = new Date(date);
  
  if (isNaN(dateObj.getTime())) return '--';
  
  return `${formatDate(date, format)} at ${formatTime(date)}`;
};

// Other formatters
export const formatWindSpeed = (speed, unit = 'kmh') => {
  if (speed === null || speed === undefined) return '--';
  
  const roundedSpeed = Math.round(speed);
  
  if (unit === 'kmh') {
    return `${roundedSpeed} km/h`;
  } else if (unit === 'mph') {
    return `${roundedSpeed} mph`;
  } else if (unit === 'ms') {
    return `${roundedSpeed} m/s`;
  }
  
  return `${roundedSpeed}`;
};

export const formatHumidity = (humidity) => {
  if (humidity === null || humidity === undefined) return '--';
  return `${Math.round(humidity)}%`;
};

export const formatPressure = (pressure, unit = 'hPa') => {
  if (pressure === null || pressure === undefined) return '--';
  
  const roundedPressure = Math.round(pressure);
  
  if (unit === 'hPa') {
    return `${roundedPressure} hPa`;
  } else if (unit === 'inHg') {
    return `${(roundedPressure * 0.02953).toFixed(2)} inHg`;
  }
  
  return `${roundedPressure}`;
};

export const formatUVIndex = (uvIndex) => {
  if (uvIndex === null || uvIndex === undefined) return '--';
  
  const roundedUV = Math.round(uvIndex * 10) / 10;
  
  let level = 'Low';
  if (roundedUV >= 11) level = 'Extreme';
  else if (roundedUV >= 8) level = 'Very High';
  else if (roundedUV >= 6) level = 'High';
  else if (roundedUV >= 3) level = 'Moderate';
  
  return `${roundedUV} (${level})`;
};

export const formatVisibility = (visibility, unit = 'km') => {
  if (visibility === null || visibility === undefined) return '--';
  
  const roundedVisibility = Math.round(visibility * 10) / 10;
  
  if (unit === 'km') {
    return `${roundedVisibility} km`;
  } else if (unit === 'miles') {
    return `${(roundedVisibility * 0.621371).toFixed(1)} mi`;
  }
  
  return `${roundedVisibility}`;
};

export const formatPrecipitation = (precipitation, unit = 'mm') => {
  if (precipitation === null || precipitation === undefined) return '0 mm';
  
  const roundedPrecip = Math.round(precipitation * 10) / 10;
  
  if (unit === 'mm') {
    return `${roundedPrecip} mm`;
  } else if (unit === 'inches') {
    return `${(roundedPrecip * 0.03937).toFixed(2)} in`;
  }
  
  return `${roundedPrecip}`;
};

export const formatPercentage = (value) => {
  if (value === null || value === undefined) return '--';
  return `${Math.round(value)}%`;
};

export const formatNumber = (value, decimals = 0) => {
  if (value === null || value === undefined) return '--';
  return value.toFixed(decimals);
};
