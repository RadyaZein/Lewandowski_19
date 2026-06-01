import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2><strong>COVID19</strong> Tracker</h2>
      <div>
        <Link to="/" style={{ marginRight: '15px' }}>Beranda</Link>
        <a href="https://covidtracking.com" target="_blank" rel="noreferrer">Sumber Data API</a>
      </div>
    </nav>
  );
};

export default Navbar;
