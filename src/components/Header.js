import React from 'react';

/* Header component - displays the Little Lemon logo and restaurant name */
function Header() {
  return (
    <header style={{
      backgroundColor: '#495E57',
      padding: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div style={{
          backgroundColor: '#F4CE14',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '30px'
        }}>
          🍋
        </div>
        <div>
          <h1 style={{ color: '#F4CE14', margin: 0, fontSize: '28px' }}>Little Lemon</h1>
          <p style={{ color: '#EDEFEE', margin: 0, fontSize: '14px' }}>Chicago</p>
        </div>
      </div>
    </header>
  );
}

export default Header;