// WMO Weather interpretation codes (WW)
// Source: https://open-meteo.com/en/docs

export const weatherCodeMap = {
  0: {
    description: 'Clear sky',
    icon: '☀️',
    category: 'clear',
  },
  1: {
    description: 'Mainly clear',
    icon: '🌤️',
    category: 'partly-cloudy',
  },
  2: {
    description: 'Partly cloudy',
    icon: '⛅',
    category: 'partly-cloudy',
  },
  3: {
    description: 'Overcast',
    icon: '☁️',
    category: 'cloudy',
  },
  45: {
    description: 'Fog',
    icon: '🌫️',
    category: 'fog',
  },
  48: {
    description: 'Depositing rime fog',
    icon: '🌫️',
    category: 'fog',
  },
  51: {
    description: 'Light drizzle',
    icon: '🌦️',
    category: 'rain',
  },
  53: {
    description: 'Moderate drizzle',
    icon: '🌦️',
    category: 'rain',
  },
  55: {
    description: 'Dense drizzle',
    icon: '🌧️',
    category: 'rain',
  },
  56: {
    description: 'Light freezing drizzle',
    icon: '🌨️',
    category: 'snow',
  },
  57: {
    description: 'Dense freezing drizzle',
    icon: '🌨️',
    category: 'snow',
  },
  61: {
    description: 'Slight rain',
    icon: '🌦️',
    category: 'rain',
  },
  63: {
    description: 'Moderate rain',
    icon: '🌧️',
    category: 'rain',
  },
  65: {
    description: 'Heavy rain',
    icon: '🌧️',
    category: 'rain',
  },
  66: {
    description: 'Light freezing rain',
    icon: '🌨️',
    category: 'snow',
  },
  67: {
    description: 'Heavy freezing rain',
    icon: '🌨️',
    category: 'snow',
  },
  71: {
    description: 'Slight snow fall',
    icon: '🌨️',
    category: 'snow',
  },
  73: {
    description: 'Moderate snow fall',
    icon: '❄️',
    category: 'snow',
  },
  75: {
    description: 'Heavy snow fall',
    icon: '❄️',
    category: 'snow',
  },
  77: {
    description: 'Snow grains',
    icon: '❄️',
    category: 'snow',
  },
  80: {
    description: 'Slight rain showers',
    icon: '🌦️',
    category: 'rain',
  },
  81: {
    description: 'Moderate rain showers',
    icon: '🌧️',
    category: 'rain',
  },
  82: {
    description: 'Violent rain showers',
    icon: '⛈️',
    category: 'rain',
  },
  85: {
    description: 'Slight snow showers',
    icon: '🌨️',
    category: 'snow',
  },
  86: {
    description: 'Heavy snow showers',
    icon: '❄️',
    category: 'snow',
  },
  95: {
    description: 'Thunderstorm',
    icon: '⛈️',
    category: 'thunderstorm',
  },
  96: {
    description: 'Thunderstorm with slight hail',
    icon: '⛈️',
    category: 'thunderstorm',
  },
  99: {
    description: 'Thunderstorm with heavy hail',
    icon: '⛈️',
    category: 'thunderstorm',
  },
};

export const getWeatherInfo = (code) => {
  return weatherCodeMap[code] || {
    description: 'Unknown',
    icon: '❓',
    category: 'unknown',
  };
};

export const getWeatherIcon = (code) => {
  return getWeatherInfo(code).icon;
};

export const getWeatherDescription = (code) => {
  return getWeatherInfo(code).description;
};

export const getWeatherCategory = (code) => {
  return getWeatherInfo(code).category;
};
