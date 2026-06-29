import React from 'react';
import './ErrorFallback.scss';

const ErrorFallback = ({ error, onRetry, message }) => {
  const displayMessage = message || error?.message || 'Something went wrong';

  return (
    <div className="error-fallback">
      <div className="error-fallback__container">
        <div className="error-fallback__icon">⚠️</div>
        <h2 className="error-fallback__title">Oops! Something went wrong</h2>
        <p className="error-fallback__message">{displayMessage}</p>
        {onRetry && (
          <button className="error-fallback__retry-btn" onClick={onRetry}>
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorFallback;
