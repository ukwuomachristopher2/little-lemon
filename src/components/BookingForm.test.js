import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from './BookingForm';

const availableTimes = ['17:00', '18:00', '19:00', '20:00'];

test('renders booking form', () => {
  render(<BookingForm availableTimes={availableTimes} onSubmit={() => {}} />);
  expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
});

test('shows error messages when form is submitted empty', () => {
  render(<BookingForm availableTimes={availableTimes} onSubmit={() => {}} />);
  fireEvent.click(screen.getByText(/reserve a table/i));
  expect(screen.getByText(/please select a date/i)).toBeInTheDocument();
  expect(screen.getByText(/please select a time/i)).toBeInTheDocument();
  expect(screen.getByText(/please select an occasion/i)).toBeInTheDocument();
});

test('submits form with valid data', () => {
  const mockSubmit = jest.fn();
  render(<BookingForm availableTimes={availableTimes} onSubmit={mockSubmit} />);

  fireEvent.change(screen.getByLabelText(/date/i), {
    target: { value: '2025-12-01' }
  });
  fireEvent.change(screen.getByLabelText(/time/i), {
    target: { value: '17:00' }
  });
  fireEvent.change(screen.getByLabelText(/number of guests/i), {
    target: { value: '4' }
  });
  fireEvent.change(screen.getByLabelText(/occasion/i), {
    target: { value: 'Birthday' }
  });

  fireEvent.click(screen.getByText(/reserve a table/i));
  expect(mockSubmit).toHaveBeenCalled();
});