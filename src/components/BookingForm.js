import React, { useState } from 'react';

/* BookingForm component - handles table reservations with validation */
function BookingForm({ availableTimes, onSubmit }) {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 1,
    occasion: ''
  });

  const [errors, setErrors] = useState({});

  // Validate form fields
  const validate = () => {
    let newErrors = {};
    if (!formData.date) newErrors.date = 'Please select a date';
    if (!formData.time) newErrors.time = 'Please select a time';
    if (formData.guests < 1 || formData.guests > 10)
      newErrors.guests = 'Guests must be between 1 and 10';
    if (!formData.occasion) newErrors.occasion = 'Please select an occasion';
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      onSubmit(formData);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px',
    marginTop: '5px'
  };

  const errorStyle = {
    color: 'red',
    fontSize: '13px',
    marginTop: '4px'
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Table booking form"
      style={{ maxWidth: '500px', margin: '0 auto' }}>

      <div style={{ marginBottom: '15px' }}>
        <label htmlFor="date">Date</label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          style={inputStyle}
          aria-required="true"
          aria-describedby="date-error"
          min={new Date().toISOString().split('T')[0]}
        />
        {errors.date && <p id="date-error" style={errorStyle}>{errors.date}</p>}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label htmlFor="time">Time</label>
        <select
          id="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          style={inputStyle}
          aria-required="true"
          aria-describedby="time-error">
          <option value="">Select a time</option>
          {availableTimes && availableTimes.map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        {errors.time && <p id="time-error" style={errorStyle}>{errors.time}</p>}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label htmlFor="guests">Number of Guests</label>
        <input
          type="number"
          id="guests"
          name="guests"
          value={formData.guests}
          onChange={handleChange}
          min="1"
          max="10"
          style={inputStyle}
          aria-required="true"
          aria-describedby="guests-error"
        />
        {errors.guests && <p id="guests-error" style={errorStyle}>{errors.guests}</p>}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={formData.occasion}
          onChange={handleChange}
          style={inputStyle}
          aria-required="true"
          aria-describedby="occasion-error">
          <option value="">Select an occasion</option>
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Business">Business</option>
          <option value="Other">Other</option>
        </select>
        {errors.occasion && <p id="occasion-error" style={errorStyle}>{errors.occasion}</p>}
      </div>

      <button
        type="submit"
        style={{
          backgroundColor: '#F4CE14',
          color: '#333',
          padding: '12px 30px',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: 'pointer',
          width: '100%'
        }}
        aria-label="Submit booking form">
        Reserve a Table
      </button>
    </form>
  );
}

export default BookingForm;