const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Dummy data for European city breaks
const dummyRecommendations = [
  {
    emoji: '🗼',
    title: 'Paris, France - City of Lights',
    description: 'Experience the magic of Paris with your family! Visit the iconic Eiffel Tower, explore the Louvre Museum, and enjoy a boat cruise along the Seine. Perfect for families with children who love art, history, and delicious French cuisine. The city offers numerous family-friendly attractions and beautiful parks for kids to play.',
    flightPrice: 120,
    hotelPrice: 80,
    totalPrice: 200,
    hotelName: 'Hotel des Grands Boulevards',
    hotelReviewScore: 8.5,
    hotelDistance: 0.8,
    hotelAmenities: 'Family rooms, breakfast included, near metro'
  },
  {
    emoji: '🚲',
    title: 'Amsterdam, Netherlands - Canal City Adventure',
    description: 'Discover Amsterdam\'s charming canals and bike-friendly streets! Take a family canal cruise, visit the Anne Frank House, and explore the interactive NEMO Science Museum. The city is perfect for families who enjoy outdoor activities and cultural experiences. Don\'t miss the famous tulip gardens in spring!',
    flightPrice: 90,
    hotelPrice: 70,
    totalPrice: 160,
    hotelName: 'Hotel Pulitzer Amsterdam',
    hotelReviewScore: 8.2,
    hotelDistance: 0.6,
    hotelAmenities: 'Canal view, family suites, bike rental'
  },
  {
    emoji: '🏖️',
    title: 'Barcelona, Spain - Mediterranean Magic',
    description: 'Enjoy the perfect blend of city and beach in Barcelona! Explore the whimsical Park Güell, visit the impressive Sagrada Familia, and relax on the beautiful Barceloneta Beach. The city offers fantastic family-friendly activities, delicious tapas, and a warm Mediterranean climate perfect for year-round visits.',
    flightPrice: 110,
    hotelPrice: 75,
    totalPrice: 185,
    hotelName: 'Hotel Casa Fuster',
    hotelReviewScore: 8.7,
    hotelDistance: 0.9,
    hotelAmenities: 'Rooftop pool, family rooms, beach access'
  },
  {
    emoji: '🏰',
    title: 'Prague, Czech Republic - Fairytale City',
    description: 'Step into a fairytale in beautiful Prague! Walk across the historic Charles Bridge, explore the magnificent Prague Castle, and enjoy a family-friendly puppet show. The city is incredibly affordable and offers stunning architecture, delicious Czech cuisine, and numerous parks perfect for children.',
    flightPrice: 80,
    hotelPrice: 45,
    totalPrice: 125,
    hotelName: 'Hotel U Prince',
    hotelReviewScore: 8.3,
    hotelDistance: 0.7,
    hotelAmenities: 'Historic building, family rooms, central location'
  },
  {
    emoji: '🎭',
    title: 'Vienna, Austria - Imperial Elegance',
    description: 'Experience the imperial grandeur of Vienna with your family! Visit the stunning Schönbrunn Palace, enjoy a classical music concert, and explore the interactive Zoom Children\'s Museum. The city offers beautiful parks, excellent public transportation, and a rich cultural heritage that will captivate both parents and children.',
    flightPrice: 100,
    hotelPrice: 85,
    totalPrice: 185,
    hotelName: 'Hotel Sacher Wien',
    hotelReviewScore: 8.9,
    hotelDistance: 0.5,
    hotelAmenities: 'Luxury family suites, spa, famous Sacher torte'
  }
];

// API Routes
app.get('/api/test', (req, res) => {
  res.json({ message: 'Family City Break Finder API is running!' });
});

app.post('/api/recommendations', (req, res) => {
  try {
    const { budget, kidsAges, availability, milesRange, otherPreferences } = req.body;
    
    // Filter recommendations based on budget
    const filteredRecommendations = dummyRecommendations.filter(rec => 
      rec.totalPrice <= budget
    );
    
    // If no recommendations fit the budget, return the cheapest ones
    const recommendations = filteredRecommendations.length > 0 
      ? filteredRecommendations.slice(0, 5)
      : dummyRecommendations.sort((a, b) => a.totalPrice - b.totalPrice).slice(0, 5);
    
    // Simulate some processing time
    setTimeout(() => {
      res.json({
        success: true,
        recommendations: recommendations,
        searchCriteria: {
          budget,
          kidsAges,
          availability,
          milesRange,
          otherPreferences
        }
      });
    }, 1000); // 1 second delay to simulate API processing
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch recommendations'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Something went wrong!'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Family City Break Finder API running on port ${PORT}`);
  console.log(`📡 API endpoint: http://localhost:${PORT}/api/recommendations`);
});
