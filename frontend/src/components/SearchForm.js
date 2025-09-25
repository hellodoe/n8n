import React, { useState } from 'react';

const SearchForm = ({ onSearch, loading }) => {
  const [formData, setFormData] = useState({
    departureCity: 'London',
    cityBreakPeriod: '2024-03-15 to 2024-03-18',
    budget: 300,
    kidsAges: '7, 10',
    availability: 'Weekend',
    milesRange: 50,
    otherPreferences: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(formData);
  };

  const handleClear = () => {
    setFormData({
      departureCity: '',
      cityBreakPeriod: '',
      budget: 0,
      kidsAges: '',
      availability: '',
      milesRange: 10,
      otherPreferences: ''
    });
  };

  return (
    <div className="search-form-container">
      <div className="form-header">
        <h2>Find City Breaks</h2>
        <p>Tell us about your family's preferences.</p>
      </div>

      <form onSubmit={handleSubmit} className="search-form">
        <div className="form-group">
          <label htmlFor="departureCity">
            <span className="emoji">📍</span>
            Departure City & Airport
          </label>
          <input
            type="text"
            id="departureCity"
            name="departureCity"
            value={formData.departureCity}
            onChange={handleInputChange}
            placeholder="e.g., London Heathrow"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="cityBreakPeriod">
            <span className="emoji">📅</span>
            City Break Period
          </label>
          <input
            type="text"
            id="cityBreakPeriod"
            name="cityBreakPeriod"
            value={formData.cityBreakPeriod}
            onChange={handleInputChange}
            placeholder="e.g., March 15-18, 2024"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="budget">
            <span className="emoji">💰</span>
            Budget per Person (EUR)
          </label>
          <input
            type="number"
            id="budget"
            name="budget"
            value={formData.budget}
            onChange={handleInputChange}
            min="50"
            max="1000"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="kidsAges">
            <span className="emoji">👶</span>
            Kids Ages
          </label>
          <input
            type="text"
            id="kidsAges"
            name="kidsAges"
            value={formData.kidsAges}
            onChange={handleInputChange}
            placeholder="e.g., 7, 10"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="availability">
            <span className="emoji">⏰</span>
            Availability
          </label>
          <select
            id="availability"
            name="availability"
            value={formData.availability}
            onChange={handleInputChange}
            required
          >
            <option value="">Select availability</option>
            <option value="Weekend">Weekend</option>
            <option value="3-day break">3-day break</option>
            <option value="Week-long">Week-long</option>
            <option value="Flexible">Flexible</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="milesRange">
            <span className="emoji">🚗</span>
            Maximum Distance (miles)
          </label>
          <div className="slider-container">
            <input
              type="range"
              id="milesRange"
              name="milesRange"
              min="10"
              max="200"
              value={formData.milesRange}
              onChange={handleInputChange}
              className="slider"
            />
            <div className="slider-labels">
              <span>10 miles</span>
              <span>100 miles</span>
              <span>200 miles</span>
            </div>
            <div className="slider-value">{formData.milesRange} miles</div>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="otherPreferences">
            <span className="emoji">✨</span>
            Other Preferences
          </label>
          <textarea
            id="otherPreferences"
            name="otherPreferences"
            value={formData.otherPreferences}
            onChange={handleInputChange}
            placeholder="e.g., cultural attractions, outdoor activities, budget-friendly"
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="search-button"
            disabled={loading}
          >
            {loading ? 'Searching...' : '🔍 Search City Breaks'}
          </button>
          <button 
            type="button" 
            className="clear-button"
            onClick={handleClear}
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;
