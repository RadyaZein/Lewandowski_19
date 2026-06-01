import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import StateDetail from './pages/StateDetail';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/state/:id" element={<StateDetail />} />
            <Route path="*" element={
              <div className="error-container glass-panel">
                <h2>Page Not Found</h2>
                <p>The page you are looking for doesn't exist.</p>
                <a href="/" className="back-btn">Go to Dashboard</a>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
