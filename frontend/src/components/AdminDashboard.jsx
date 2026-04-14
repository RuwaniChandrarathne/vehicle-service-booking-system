import { useState, useEffect } from 'react';
import api from '../services/api';

function AdminDashboard({ token, onLogout }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const bookingsData = await api.getBookings(token);
      setBookings(bookingsData);
    } catch (error) {
      setMessage('Error loading bookings');
      console.error('Error loading bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      await api.updateBookingStatus(bookingId, newStatus, token);
      setMessage('Booking status updated successfully!');
      loadBookings(); // Reload bookings
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error updating booking status');
      console.error('Error updating status:', error);
    }
  };

  const handleDelete = async (bookingId) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) {
      return;
    }

    try {
      await api.deleteBooking(bookingId, token);
      setMessage('Booking deleted successfully!');
      loadBookings(); // Reload bookings
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error deleting booking');
      console.error('Error deleting booking:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'status-pending';
      case 'Approved': return 'status-approved';
      case 'Completed': return 'status-completed';
      case 'Rejected': return 'status-rejected';
      default: return '';
    }
  };

  if (loading) {
    return <div className="loading">Loading bookings...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <button onClick={onLogout} className="logout-btn">Logout</button>
      </div>

      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="bookings-summary">
        <div className="summary-item">
          <h3>Total Bookings</h3>
          <span className="number">{bookings.length}</span>
        </div>
        <div className="summary-item">
          <h3>Pending</h3>
          <span className="number">{bookings.filter(b => b.status === 'Pending').length}</span>
        </div>
        <div className="summary-item">
          <h3>Approved</h3>
          <span className="number">{bookings.filter(b => b.status === 'Approved').length}</span>
        </div>
        <div className="summary-item">
          <h3>Completed</h3>
          <span className="number">{bookings.filter(b => b.status === 'Completed').length}</span>
        </div>
      </div>

      <div className="bookings-table">
        <h3>All Bookings</h3>
        {bookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Vehicle</th>
                <th>Service</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>{booking.customerName}</td>
                  <td>{booking.phone}</td>
                  <td>{booking.vehicleNumber}</td>
                  <td>{booking.serviceType}</td>
                  <td>{booking.date}</td>
                  <td>{booking.time}</td>
                  <td>
                    <span className={`status ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    <select
                      value={booking.status}
                      onChange={(e) => handleStatusChange(booking._id, e.target.value)}
                      className="status-select"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Completed">Completed</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                    <button
                      onClick={() => handleDelete(booking._id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;