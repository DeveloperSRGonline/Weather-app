import React from 'react';
import './LoadingSkeleton.scss';

const LoadingSkeleton = ({ type = 'card', count = 1 }) => {
  const renderSkeleton = () => {
    switch (type) {
      case 'card':
        return (
          <div className="skeleton skeleton--card">
            <div className="skeleton__header">
              <div className="skeleton__title"></div>
              <div className="skeleton__subtitle"></div>
            </div>
            <div className="skeleton__content">
              <div className="skeleton__line"></div>
              <div className="skeleton__line"></div>
              <div className="skeleton__line skeleton__line--short"></div>
            </div>
          </div>
        );

      case 'weather':
        return (
          <div className="skeleton skeleton--weather">
            <div className="skeleton__icon"></div>
            <div className="skeleton__temperature"></div>
            <div className="skeleton__description"></div>
          </div>
        );

      case 'metric':
        return (
          <div className="skeleton skeleton--metric">
            <div className="skeleton__label"></div>
            <div className="skeleton__value"></div>
          </div>
        );

      case 'forecast':
        return (
          <div className="skeleton skeleton--forecast">
            <div className="skeleton__day"></div>
            <div className="skeleton__icon"></div>
            <div className="skeleton__temp"></div>
          </div>
        );

      case 'text':
        return <div className="skeleton skeleton--text"></div>;

      case 'circle':
        return <div className="skeleton skeleton--circle"></div>;

      default:
        return <div className="skeleton"></div>;
    }
  };

  return (
    <div className="loading-skeleton">
      {Array.from({ length: count }).map((_, index) => (
        <React.Fragment key={index}>{renderSkeleton()}</React.Fragment>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
