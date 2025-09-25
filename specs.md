# Family City Break Finder - Project Specification

## Requirements

### User Input
- Departure city and airport
- City break period (dates)
- Budget per person
- Availability (when they're free)
- Other preferences

### Output
- 5 city break recommendations with:
  - **Bold titles** with emojis
  - 2-4 sentence descriptions
  - Flight ticket costs
  - Hotel booking costs
  - Total cumulative costs within budget

### Hotel Criteria
- Review score > 8.0 on Booking.com
- Distance from city center < 1km

## Tech Stack

- **Frontend**: React.js
- **Backend**: Express.js
- **AI Integration**: Claude Messages API with web search tool
- **Styling**: CSS (simple and clean)

## Design Guidelines

- Clean, family-friendly interface
- Mobile-responsive design
- Simple form layout with clear input fields
- Card-based recommendation display
- Emoji integration for visual appeal
- Clear pricing breakdown
- European city focus

## Milestones

### Milestone 1: UI Setup with Dummy Data
- Set up React frontend with form inputs
- Create Express.js backend structure
- Implement dummy data for 5 European cities
- Display recommendations in card format
- Basic styling and responsive design

### Milestone 2: Claude API Integration
- Integrate Claude Messages API with web search tool
- Connect form inputs to API calls
- Generate real-time recommendations
- Implement proper error handling
- Add loading states

### Milestone 3: Polish & Enhancement
- Add advanced filtering options
- Implement user preferences storage
- Add weather integration
- Performance optimization
- Final UI/UX improvements
