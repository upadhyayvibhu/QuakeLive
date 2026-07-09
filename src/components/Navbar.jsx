import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav
      style={{
        backgroundColor: '#0C1F3F',
        color: '#fff',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: 'inset 0 -5px 0 #000',
      }}
    >
      <h2 style={{ margin: 0 }}>🌍 QuackLive</h2>
      <div>
        <Link to="/" style={linkStyle}>Map View</Link>
        <Link to="/chart/line" style={linkStyle}>Line Chart</Link>
        <Link to="/chart/pie" style={linkStyle}>Pie Chart</Link>
        <Link to="/chart/mag" style={linkStyle}>Magnitude Chart</Link>
      </div>
    </nav>
  );
};

const linkStyle = {
  color: '#61dafb',
  marginRight: '20px',
  textDecoration: 'none',
  fontWeight: '500',
};

export default Navbar;
