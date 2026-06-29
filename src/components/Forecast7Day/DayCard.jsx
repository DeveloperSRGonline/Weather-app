import React from 'react';
import { formatTemperature, formatDate } from '../../utils/formatters';
import { getWeatherIcon } from '../../utils/weatherCodeMap';
import './DayCard.scss';

const DayCard = ({ day, isToday = false }) => {
  const { date, weatherCode, maxTemp, minTemp } = day;

  return (
    <div className={`day-card ${isToday ? 'day-card--today' : ''}`}>
      <span className="day-card__day">
        {isToday ? 'Today' : formatDate(date, 'short')}
      </span>
      <span className="day-card__icon">{getWeatherIcon(weatherCode)}</span>
      <div className="day-card__temperatures">
        <span className="day-card__temp day-card__temp--high">
          {formatTemperature(maxTemp)}
        </span>
        <span className="day-card__temp day-card__temp--low">
          {formatTemperature(minTemp)}
        </span>
      </div>
    </div>
  );
};

export default DayCard;
