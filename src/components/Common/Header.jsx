import React, { useState, useEffect } from 'react';
import { useWeather } from '../../hooks/useWeather';
import './Header.scss';

const Header = () => {
  const { selectedLocation, refreshWeather, loading } = useWeather();
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    // Set initial theme
    const savedTheme = localStorage.getItem('weather_app_theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('weather_app_theme', newTheme);
  };

  const handleRefresh = () => {
    refreshWeather();
  };

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__location">
          <h1 className="header__title">Weather App</h1>
          {selectedLocation && (
            <p className="header__location-name">
              {selectedLocation.name}, {selectedLocation.country}
            </p>
          )}
        </div>
        <div className="header__actions">
          <button
            className="header__theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button
            className="header__refresh-btn"
            onClick={handleRefresh}
            disabled={loading}
            aria-label="Refresh weather data"
          >
            <span className={`header__refresh-icon ${loading ? 'spinning' : ''}`}>
              🔄
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
