import React, { useState } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import { searchCities } from '../../services/geocodingAPI';
import { validateSearchQuery } from '../../utils/validators';
import './SearchInput.scss';

const SearchInput = ({ onLocationSelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const debouncedQuery = useDebounce(query, 300);

  React.useEffect(() => {
    const handleSearch = async () => {
      if (!debouncedQuery.trim()) {
        setResults([]);
        setShowResults(false);
        return;
      }

      const validation = validateSearchQuery(debouncedQuery);
      if (!validation.isValid) {
        return;
      }

      setLoading(true);
      try {
        const data = await searchCities(debouncedQuery);
        if (data?.results) {
          setResults(data.results);
          setShowResults(true);
        } else {
          setResults([]);
        }
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    handleSearch();
  }, [debouncedQuery]);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleLocationSelect = (location) => {
    onLocationSelect(location);
    setQuery('');
    setResults([]);
    setShowResults(false);
  };

  const handleBlur = () => {
    setTimeout(() => setShowResults(false), 200);
  };

  const handleFocus = () => {
    if (results.length > 0) {
      setShowResults(true);
    }
  };

  return (
    <div className="search-input">
      <div className="search-input__container">
        <span className="search-input__icon">🔍</span>
        <input
          type="text"
          className="search-input__field"
          placeholder="Search for a city..."
          value={query}
          onChange={handleInputChange}
          onBlur={handleBlur}
          onFocus={handleFocus}
          aria-label="Search city"
        />
        {loading && <span className="search-input__loading">⏳</span>}
      </div>
      {showResults && results.length > 0 && (
        <div className="search-input__results">
          {results.map((result, index) => (
            <button
              key={index}
              className="search-input__result-item"
              onClick={() => handleLocationSelect(result)}
            >
              <span className="search-input__result-name">{result.name}</span>
              <span className="search-input__result-country">
                {result.country}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchInput;
