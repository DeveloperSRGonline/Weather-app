import React from 'react';
import { useWeather } from '../../hooks/useWeather';
import LoadingSkeleton from '../Common/LoadingSkeleton';
import ErrorFallback from '../Common/ErrorFallback';
import DayCard from './DayCard';
import './Forecast7Day.scss';

const Forecast7Day = () => {
  const { forecastData, loading, error } = useWeather();

  if (loading) {
    return (
      <div className="forecast-7day">
        <h2 className="forecast-7day__title">7-Day Forecast</h2>
        <div className="forecast-7day__skeleton">
          {Array.from({ length: 7 }).map((_, index) => (
            <LoadingSkeleton key={index} type="card" count={1} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return <ErrorFallback error={error} />;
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
    <div className="forecast-7day">
      <h2 className="forecast-7day__title">7-Day Forecast</h2>
      <div className="forecast-7day__grid">
        {forecastDays.map((day, index) => (
          <DayCard key={index} day={day} isToday={index === 0} />
        ))}
      </div>
    </div>
  );
};

export default Forecast7Day;
