import React from 'react';
import { useWeather } from '../../hooks/useWeather';
import { formatTemperature, formatDate } from '../../utils/formatters';
import { getWeatherIcon } from '../../utils/weatherCodeMap';
import './ForecastCard.scss';

const ForecastCard = () => {
  const { forecastData, loading } = useWeather();

  if (loading) {
    return (
      <div className="forecast-card">
        <h3 className="forecast-card__title">7-Day Forecast</h3>
        <div className="forecast-card__skeleton">
          {Array.from({ length: 7 }).map((_, index) => (
            <div key={index} className="forecast-card__skeleton-item">
              <div className="forecast-card__skeleton-day"></div>
              <div className="forecast-card__skeleton-icon"></div>
              <div className="forecast-card__skeleton-temp"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!forecastData || !forecastData.time) {
    return null;
  }

  const forecastDays = forecastData.time.slice(0, 7).map((date, index) => ({
    date,
    weatherCode: forecastData.weather_code[index],
    maxTemp: forecastData.temperature_2m_max[index],
    minTemp: forecastData.temperature_2m_min[index],
  }));

  return (
    <div className="forecast-card">
      <h3 className="forecast-card__title">7-Day Forecast</h3>
      <div className="forecast-card__list">
        {forecastDays.map((day, index) => (
          <div key={index} className="forecast-card__item">
            <span className="forecast-card__day">
              {index === 0 ? 'Today' : formatDate(day.date, 'short')}
            </span>
            <span className="forecast-card__icon">
              {getWeatherIcon(day.weatherCode)}
            </span>
            <div className="forecast-card__temperatures">
              <span className="forecast-card__temp forecast-card__temp--high">
                {formatTemperature(day.maxTemp)}
              </span>
              <span className="forecast-card__temp forecast-card__temp--low">
                {formatTemperature(day.minTemp)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastCard;
