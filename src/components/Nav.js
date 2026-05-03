import React from 'react';
import { Link } from 'react-router-dom';

/* Nav component - navigation menu for Little Lemon */
function Nav() {
  return (
    <nav style={{
      backgroundColor: '#fff',
      padding: '15px 20px',
      borderBottom: '2px solid #F4CE14'
    }}
    aria-label="Main navigation">
      <ul style={{
        listStyle: 'none',
        display: 'flex',
        gap: '30px',
        margin: 0,
        padding: 0,
        flexWrap: 'wrap'
      }}>
        <li>
          <Link to="/" style={{ textDecoration: 'none', color: '#495E57', fontWeight: 'bold' }}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/booking" style={{ textDecoration: 'none', color: '#495E57', fontWeight: 'bold' }}>
            Reserve a Table
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;