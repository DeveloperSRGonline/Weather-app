import httpClient from './httpClient';
import { WEATHER_ENDPOINT, WEATHER_PARAMS } from '../utils/constants';

export const fetchCurrentWeather = async (latitude, longitude) => {
  try {
    const params = {
      latitude,
      longitude,
      current: WEATHER_PARAMS.current.join(','),
      timezone: WEATHER_PARAMS.timezone,
    };

    const response = await httpClient.get(WEATHER_ENDPOINT, { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const fetchForecast = async (latitude, longitude, days = 7) => {
  try {
    const params = {
      latitude,
      longitude,
      daily: WEATHER_PARAMS.daily.join(','),
      hourly: WEATHER_PARAMS.hourly.join(','),
      timezone: WEATHER_PARAMS.timezone,
      forecast_days: days,
    };

    const response = await httpClient.get(WEATHER_ENDPOINT, { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const fetchCompleteWeatherData = async (latitude, longitude, days = 7) => {
  try {
    const params = {
      latitude,
      longitude,
      current: WEATHER_PARAMS.current.join(','),
      daily: WEATHER_PARAMS.daily.join(','),
      hourly: WEATHER_PARAMS.hourly.join(','),
      timezone: WEATHER_PARAMS.timezone,
      forecast_days: days,
    };

    const response = await httpClient.get(WEATHER_ENDPOINT, { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const fetchHourlyForecast = async (latitude, longitude, hours = 24) => {
  try {
    const params = {
      latitude,
      longitude,
      hourly: WEATHER_PARAMS.hourly.join(','),
      timezone: WEATHER_PARAMS.timezone,
      forecast_hours: hours,
    };

    const response = await httpClient.get(WEATHER_ENDPOINT, { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};
