import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Common/Header';
import Home from './components/Home/Home';
import Search from './components/Search/Search';
import Forecast7Day from './components/Forecast7Day/Forecast7Day';
import { useWeather } from './hooks/useWeather';
import './App.scss';

function App() {
  const { selectedLocation, switchLocation } = useWeather();
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    const handleLocationSelected = (event) => {
      const location = event.detail;
      switchLocation(location);
    };

    window.addEventListener('locationSelected', handleLocationSelected);
    return () => {
      window.removeEventListener('locationSelected', handleLocationSelected);
    };
  }, [switchLocation]);

  const toggleSearch = () => {
    setShowSearch(!showSearch);
  };

  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/forecast" element={<Forecast7Day />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
