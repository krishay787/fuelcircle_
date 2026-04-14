import React, { useEffect, useState } from 'react';
import { fetchCircles } from '../api';

function Community() {
  const [circles, setCircles] = useState([]);

  useEffect(() => {
    fetchCircles().then(data => setCircles(data));
  }, []);

  return (
    <div className="animate-fade-in">
      <h1>Community Circles</h1>
      <div className="glass-panel" style={{ borderLeft: '4px solid var(--accent-color)' }}>
        <h2>🔥 Active Challenge!</h2>
        <p>Complete 3 workouts this week to earn the Fit Streak Badge.</p>
      </div>

      <div className="grid-2">
        {circles.map(circle => (
          <div key={circle.id} className="glass-panel">
            <h3>{circle.name}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{circle.members.toLocaleString()} members</p>
            <div style={{ marginTop: '15px', padding: '10px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
              <strong>Top Earner:</strong> {circle.topUser}
            </div>
            <button style={{
              width: '100%', padding: '10px', marginTop: '15px',
              background: 'var(--primary-color)', color: '#fff', border: 'none',
              borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold'
            }}>Join Circle</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Community;
