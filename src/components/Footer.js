import React from 'react';

/* Footer component - displays contact info and copyright */
function Footer() {
  return (
    <footer style={{
      backgroundColor: '#495E57',
      color: '#EDEFEE',
      padding: '40px 20px',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h3 style={{ color: '#F4CE14', marginBottom: '10px' }}>Little Lemon</h3>
          <p>123 Main Street</p>
          <p>Chicago, IL 60601</p>
        </div>

        <div>
          <h3 style={{ color: '#F4CE14', marginBottom: '10px' }}>Contact</h3>
          <p>Phone: (312) 555-1234</p>
          <p>Email: info@littlelemon.com</p>
        </div>

        <div>
          <h3 style={{ color: '#F4CE14', marginBottom: '10px' }}>Opening Hours</h3>
          <p>Monday - Friday: 5pm - 10pm</p>
          <p>Saturday - Sunday: 4pm - 11pm</p>
        </div>
      </div>

      <p style={{ textAlign: 'center', marginTop: '30px', color: '#F4CE14' }}>
        © 2024 Little Lemon Restaurant. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;