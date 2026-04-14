const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Mock Data
const fuelScoreData = {
  score: 87,
  nutrition: 90,
  hydration: 85,
  sleep: 80,
  activity: 95
};

const streaksData = [
  { id: 1, name: 'Drink 2L Water', currentStreak: 12, target: 30 },
  { id: 2, name: 'No Sugar', currentStreak: 5, target: 7 },
  { id: 3, name: '10k Steps', currentStreak: 3, target: 7 }
];

const suggestionsData = [
  { id: 1, title: 'Improve Sleep', description: 'Try going to bed 30 mins earlier to boost your sleep score.', impact: '+5 pts' },
  { id: 2, title: 'Hydration Goal', description: 'You are close to your target, drink one more glass!', impact: '+2 pts' }
];

const circlesData = [
  { id: 1, name: 'College Students', members: 1250, topUser: 'Emily R.' },
  { id: 2, name: 'Diabetes Friendly Eating', members: 840, topUser: 'Michael T.' },
  { id: 3, name: 'Healthy Meals Under ₹100', members: 2100, topUser: 'Rahul K.' }
];

// API Endpoints
app.get('/api/fuelscore', (req, res) => {
  res.json(fuelScoreData);
});

app.get('/api/streaks', (req, res) => {
  res.json(streaksData);
});

app.get('/api/suggestions', (req, res) => {
  res.json(suggestionsData);
});

app.get('/api/circles', (req, res) => {
  res.json(circlesData);
});

app.get('/', (req, res) => {
  res.send('FuelCircle Backend is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
