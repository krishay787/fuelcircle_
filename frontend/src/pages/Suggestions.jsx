import React, { useEffect, useState } from 'react';
import { fetchSuggestions } from '../api';

function Suggestions() {
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetchSuggestions().then(data => setSuggestions(data));
  }, []);

  return (
    <div className="animate-fade-in">
      <h1>Smart Suggestions</h1>
      <div className="grid-2">
        {suggestions.map(s => (
          <div key={s.id} className="glass-panel">
            <h3>{s.title}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{s.description}</p>
            <div style={{ marginTop: '10px', color: 'var(--accent-color)', fontWeight: 'bold' }}>
              Impact: {s.impact}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Suggestions;
