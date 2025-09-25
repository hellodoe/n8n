import React, { useState } from 'react';
import './App.css';
import SearchForm from './components/SearchForm';
import Recommendations from './components/Recommendations';

function App() {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (formData) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch recommendations');
      }

      const data = await response.json();
      setRecommendations(data.recommendations);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <div className="target-logo">🎯</div>
            <h1>Family City Break Finder</h1>
          </div>
          <p className="tagline">Discover perfect city breaks for your family</p>
          <a href="#" className="new-search">New Search</a>
        </div>
      </header>

      <main className="main-content">
        <div className="content-container">
          <div className="left-column">
            <SearchForm onSearch={handleSearch} loading={loading} />
          </div>
          
          <div className="right-column">
            {error && (
              <div className="error-message">
                <p>Error: {error}</p>
              </div>
            )}
            <Recommendations 
              recommendations={recommendations} 
              loading={loading}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
