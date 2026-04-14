import React, { useEffect, useState } from 'react';
import { fetchFuelScore, fetchStreaks } from '../api';

function Dashboard() {
  const [fuelScore, setFuelScore] = useState(null);
  const [streaks, setStreaks] = useState([]);

  useEffect(() => {
    fetchFuelScore().then(data => setFuelScore(data));
    fetchStreaks().then(data => setStreaks(data));
  }, []);

  return (
    <div className="animate-fade-in">
      <h1>Dashboard</h1>
      
      {fuelScore && (
        <div className="fuel-score-display">
          <div className="fuel-score-value">{fuelScore.score}</div>
          <div className="fuel-score-label">FuelScore</div>
        </div>
      )}

      <h2>Active Streaks</h2>
      <div className="grid-2">
        {streaks.map(streak => (
          <div key={streak.id} className="glass-panel">
            <h3>{streak.name}</h3>
            <p style={{ color: 'var(--success)' }}>{streak.currentStreak} days streak!</p>
            <progress value={streak.currentStreak} max={streak.target} style={{width: '100%'}}/>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Target: {streak.target} days</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
