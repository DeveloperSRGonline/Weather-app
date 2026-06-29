import React from 'react';
import { useWeather } from '../../hooks/useWeather';
import {
  formatHumidity,
  formatWindSpeed,
  formatPressure,
  formatVisibility,
} from '../../utils/formatters';
import './MetricsGrid.scss';

const MetricsGrid = () => {
  const { currentWeather, loading } = useWeather();

  if (loading) {
    return (
      <div className="metrics-grid">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="metric-card metric-card--skeleton">
            <div className="metric-card__skeleton-label"></div>
            <div className="metric-card__skeleton-value"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!currentWeather) {
    return null;
  }

  const metrics = [
    {
      label: 'Humidity',
      value: formatHumidity(currentWeather.relative_humidity_2m),
      icon: '💧',
    },
    {
      label: 'Wind Speed',
      value: formatWindSpeed(currentWeather.wind_speed_10m),
      icon: '💨',
    },
    {
      label: 'Pressure',
      value: formatPressure(currentWeather.pressure_msl),
      icon: '🌡️',
    },
    {
      label: 'Cloud Cover',
      value: `${currentWeather.cloud_cover}%`,
      icon: '☁️',
    },
  ];

  return (
    <div className="metrics-grid">
      {metrics.map((metric, index) => (
        <div key={index} className="metric-card">
          <span className="metric-card__icon">{metric.icon}</span>
          <div className="metric-card__info">
            <p className="metric-card__label">{metric.label}</p>
            <p className="metric-card__value">{metric.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsGrid;
