import React from 'react';

function Profile() {
  return (
    <div className="animate-fade-in">
      <h1>Your Profile</h1>
      
      <div className="glass-panel">
        <h2>Consistency Summary</h2>
        <p style={{ color: 'var(--text-secondary)' }}>You've kept your hydration streak for 12 days straight. Great job!</p>
      </div>
      
      <div className="glass-panel">
        <h2>FuelScore History</h2>
        <div style={{
          height: '200px', 
          background: 'linear-gradient(to top, rgba(102, 252, 241, 0.1), transparent)',
          borderBottom: '2px solid var(--accent-color)',
          display: 'flex',
          alignItems: 'flex-end',
          padding: '10px',
          gap: '20px'
        }}>
          {/* Simple mock chart bars */}
          <div style={{ height: '40%', width: '30px', background: 'var(--primary-color)' }}></div>
          <div style={{ height: '50%', width: '30px', background: 'var(--primary-color)' }}></div>
          <div style={{ height: '45%', width: '30px', background: 'var(--primary-color)' }}></div>
          <div style={{ height: '70%', width: '30px', background: 'var(--primary-color)' }}></div>
          <div style={{ height: '85%', width: '30px', background: 'var(--accent-color)' }}></div>
        </div>
        <p style={{ textAlign: 'center', marginTop: '10px', color: 'var(--text-secondary)' }}>Last 5 Weeks</p>
      </div>
    </div>
  );
}

export default Profile;
