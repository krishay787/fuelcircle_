import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Suggestions from './pages/Suggestions';
import Community from './pages/Community';
import Profile from './pages/Profile';

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <div className="container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/suggestions" element={<Suggestions />} />
            <Route path="/community" element={<Community />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>

        <nav className="nav-bar">
          <NavLink to="/" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Dashboard</NavLink>
          <NavLink to="/suggestions" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Suggestions</NavLink>
          <NavLink to="/community" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Community</NavLink>
          <NavLink to="/profile" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Profile</NavLink>
        </nav>
      </div>
    </BrowserRouter>
  );
}

export default App;
