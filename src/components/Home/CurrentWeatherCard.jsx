import React from 'react';
import { useWeather } from '../../hooks/useWeather';
import { formatTemperature } from '../../utils/formatters';
import { getWeatherIcon, getWeatherDescription } from '../../utils/weatherCodeMap';
import './CurrentWeatherCard.scss';

const CurrentWeatherCard = () => {
  const { currentWeather, selectedLocation, loading } = useWeather();

  if (loading) {
    return (
      <div className="current-weather-card">
        <div className="current-weather-card__skeleton">
          <div className="current-weather-card__skeleton-icon"></div>
          <div className="current-weather-card__skeleton-temp"></div>
          <div className="current-weather-card__skeleton-desc"></div>
        </div>
      </div>
    );
  }

  if (!currentWeather) {
    return null;
  }

  const weatherIcon = getWeatherIcon(currentWeather.weather_code);
  const weatherDescription = getWeatherDescription(currentWeather.weather_code);
  const temperature = formatTemperature(currentWeather.temperature_2m);
  const feelsLike = formatTemperature(currentWeather.apparent_temperature);
  const isDay = currentWeather.is_day === 1;

  return (
    <div className="current-weather-card">
      <div className="current-weather-card__main">
        <div className="current-weather-card__icon-container">
          <span className="current-weather-card__icon">{weatherIcon}</span>
          <span className="current-weather-card__day-night">
            {isDay ? '☀️' : '🌙'}
          </span>
        </div>
        <div className="current-weather-card__temperature">
          <span className="current-weather-card__temp-value">{temperature}</span>
          <span className="current-weather-card__feels-like">
            Feels like {feelsLike}
          </span>
        </div>
      </div>
      <div className="current-weather-card__info">
        <h2 className="current-weather-card__description">{weatherDescription}</h2>
        {selectedLocation && (
          <p className="current-weather-card__location">
            {selectedLocation.name}, {selectedLocation.country}
          </p>
        )}
      </div>
    </div>
  );
};

export default CurrentWeatherCard;
