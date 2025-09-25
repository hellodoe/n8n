import React from 'react';

const Recommendations = ({ recommendations, loading }) => {
  if (loading) {
    return (
      <div className="recommendations-container">
        <div className="recommendations-header">
          <h2>Top 5 Recommendations</h2>
          <p>Perfect matches for your family.</p>
        </div>
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Finding the best city breaks for you...</p>
        </div>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return (
      <div className="recommendations-container">
        <div className="recommendations-header">
          <h2>Top 5 Recommendations</h2>
          <p>Perfect matches for your family.</p>
        </div>
        <div className="no-results">
          <p>Enter your preferences and click "Search City Breaks" to find recommendations.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="recommendations-container">
      <div className="recommendations-header">
        <h2>Top 5 Recommendations</h2>
        <p>Perfect matches for your family.</p>
        <div className="sort-indicator">SORTED BY RELEVANCE</div>
      </div>

      <div className="recommendations-list">
        {recommendations.map((rec, index) => (
          <div key={index} className="recommendation-card">
            <div className="card-header">
              <div className="card-number">
                <span className="number-circle">#{index + 1}</span>
                <span className="card-emoji">{rec.emoji}</span>
              </div>
            </div>
            
            <div className="card-content">
              <h3 className="card-title">
                <strong>{rec.title}</strong>
              </h3>
              
              <p className="card-description">
                {rec.description}
              </p>

              <div className="pricing-section">
                <h4>💰 Pricing Breakdown:</h4>
                <div className="pricing-details">
                  <div className="price-item">
                    <span>Flight:</span>
                    <span>€{rec.flightPrice} per person</span>
                  </div>
                  <div className="price-item">
                    <span>Hotel:</span>
                    <span>€{rec.hotelPrice} per person per night</span>
                  </div>
                  <div className="price-item total">
                    <span>Total:</span>
                    <span>€{rec.totalPrice} per person</span>
                  </div>
                </div>
              </div>

              <div className="hotel-section">
                <h4>📍 Hotel Details:</h4>
                <div className="hotel-details">
                  <div className="hotel-item">
                    <span>🏨 {rec.hotelName}</span>
                    <span className="review-score">{rec.hotelReviewScore}/10</span>
                  </div>
                  <div className="hotel-item">
                    <span>📍 {rec.hotelDistance} km from city center</span>
                  </div>
                  <div className="hotel-item">
                    <span>✨ {rec.hotelAmenities}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Recommendations;
