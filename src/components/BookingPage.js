import React, { useState } from 'react';
import BookingForm from './BookingForm';

/* BookingPage component - manages available times and booking state */
function BookingPage() {
  const [availableTimes] = useState([
    '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'
  ]);

  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (formData) => {
    console.log('Booking submitted:', formData);
    setConfirmed(true);
  };

  return (
    <section aria-label="Table booking page"
      style={{ padding: '40px 20px' }}>

      <h2 style={{
        color: '#495E57',
        textAlign: 'center',
        marginBottom: '30px',
        fontSize: '32px'
      }}>
        Reserve a Table
      </h2>

      {confirmed ? (
        <div style={{
          textAlign: 'center',
          padding: '40px',
          backgroundColor: '#F4CE14',
          borderRadius: '12px',
          maxWidth: '500px',
          margin: '0 auto'
        }}
        role="alert"
        aria-live="polite">
          <h3 style={{ fontSize: '24px', marginBottom: '10px' }}>
            🎉 Booking Confirmed!
          </h3>
          <p>Thank you! Your table has been reserved successfully.</p>
          <button
            onClick={() => setConfirmed(false)}
            style={{
              marginTop: '20px',
              backgroundColor: '#495E57',
              color: '#fff',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px'
            }}>
            Make Another Booking
          </button>
        </div>
      ) : (
        <BookingForm
          availableTimes={availableTimes}
          onSubmit={handleSubmit}
        />
      )}
    </section>
  );
}

export default BookingPage;