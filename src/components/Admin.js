import React, { useState, useEffect } from 'react';
import './Admin.css';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

// Mock data
const revenueData = [
  { month: 'Jan', revenue: 12400, bookings: 245, users: 180 },
  { month: 'Feb', revenue: 15200, bookings: 298, users: 220 },
  { month: 'Mar', revenue: 18900, bookings: 367, users: 285 },
  { month: 'Apr', revenue: 16800, bookings: 321, users: 310 },
  { month: 'May', revenue: 21500, bookings: 412, users: 350 },
  { month: 'Jun', revenue: 24300, bookings: 478, users: 420 },
];

const slotStatusData = [
  { name: 'Occupied', value: 45, color: '#e74c3c' },
  { name: 'Available', value: 28, color: '#27ae60' },
  { name: 'Reserved', value: 15, color: '#f39c12' },
  { name: 'Maintenance', value: 12, color: '#95a5a6' },
];

const hourlyOccupancy = [
  { hour: '6:00', occupancy: 15 },
  { hour: '8:00', occupancy: 65 },
  { hour: '10:00', occupancy: 85 },
  { hour: '12:00', occupancy: 95 },
  { hour: '14:00', occupancy: 75 },
  { hour: '16:00', occupancy: 88 },
  { hour: '18:00', occupancy: 70 },
  { hour: '20:00', occupancy: 45 },
  { hour: '22:00', occupancy: 25 },
];

function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [parkingSlots, setParkingSlots] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    // Initialize mock data
    setUsers([
      { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+1234567890', status: 'active', joinDate: '2024-01-15', totalBookings: 25 },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+1234567891', status: 'active', joinDate: '2024-01-20', totalBookings: 18 },
      { id: 3, name: 'Mike Johnson', email: 'mike@example.com', phone: '+1234567892', status: 'inactive', joinDate: '2024-02-01', totalBookings: 8 },
      { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', phone: '+1234567893', status: 'active', joinDate: '2024-02-10', totalBookings: 32 },
      { id: 5, name: 'David Brown', email: 'david@example.com', phone: '+1234567894', status: 'active', joinDate: '2024-02-15', totalBookings: 15 },
    ]);

    setParkingSlots([
      { id: 1, slotNumber: 'A1', location: 'Block A - Level 1', status: 'occupied', type: 'regular', rate: 5.00, lastUpdated: '2024-01-15 10:30' },
      { id: 2, slotNumber: 'A2', location: 'Block A - Level 1', status: 'available', type: 'regular', rate: 5.00, lastUpdated: '2024-01-15 09:15' },
      { id: 3, slotNumber: 'A3', location: 'Block A - Level 1', status: 'reserved', type: 'premium', rate: 8.00, lastUpdated: '2024-01-15 11:45' },
      { id: 4, slotNumber: 'B1', location: 'Block B - Level 1', status: 'maintenance', type: 'disabled', rate: 5.00, lastUpdated: '2024-01-14 16:20' },
      { id: 5, slotNumber: 'B2', location: 'Block B - Level 1', status: 'occupied', type: 'regular', rate: 5.00, lastUpdated: '2024-01-15 12:00' },
      { id: 6, slotNumber: 'C1', location: 'Block C - Level 2', status: 'available', type: 'premium', rate: 8.00, lastUpdated: '2024-01-15 08:30' },
    ]);

    setBookings([
      { id: 1, userId: 1, userName: 'John Doe', slotNumber: 'A1', startTime: '2024-01-15 09:00', endTime: '2024-01-15 17:00', duration: '8 hours', amount: 40.00, status: 'active', vehicleNumber: 'ABC-123' },
      { id: 2, userId: 2, userName: 'Jane Smith', slotNumber: 'B2', startTime: '2024-01-15 10:00', endTime: '2024-01-15 14:00', duration: '4 hours', amount: 20.00, status: 'completed', vehicleNumber: 'XYZ-789' },
      { id: 3, userId: 4, userName: 'Sarah Wilson', slotNumber: 'A3', startTime: '2024-01-15 14:00', endTime: '2024-01-15 18:00', duration: '4 hours', amount: 32.00, status: 'pending', vehicleNumber: 'DEF-456' },
      { id: 4, userId: 3, userName: 'Mike Johnson', slotNumber: 'C1', startTime: '2024-01-14 11:00', endTime: '2024-01-14 15:00', duration: '4 hours', amount: 32.00, status: 'cancelled', vehicleNumber: 'GHI-321' },
    ]);

    // Update time every second
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculate dashboard statistics
  const totalRevenue = bookings.reduce((sum, booking) => sum + booking.amount, 0);
  const activeUsers = users.filter(user => user.status === 'active').length;
  const totalBookings = bookings.length;
  const occupancyRate = ((parkingSlots.filter(slot => slot.status === 'occupied').length / parkingSlots.length) * 100).toFixed(1);

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setModalType('');
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };

  const handleUpdateSlotStatus = (slotId, newStatus) => {
    setParkingSlots(parkingSlots.map(slot => 
      slot.id === slotId 
        ? { ...slot, status: newStatus, lastUpdated: new Date().toLocaleString() }
        : slot
    ));
  };

  const handleUpdateBookingStatus = (bookingId, newStatus) => {
    setBookings(bookings.map(booking => 
      booking.id === bookingId ? { ...booking, status: newStatus } : booking
    ));
  };

  const renderDashboard = () => (
    <div className="dashboard-content">
      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card revenue">
          <div className="stat-icon">
            <i className="fas fa-dollar-sign"></i>
          </div>
          <div className="stat-details">
            <h3>${totalRevenue.toLocaleString()}</h3>
            <p>Total Revenue</p>
            <span className="stat-change positive">+12.5% vs last month</span>
          </div>
        </div>
        <div className="stat-card users">
          <div className="stat-icon">
            <i className="fas fa-users"></i>
          </div>
          <div className="stat-details">
            <h3>{activeUsers}</h3>
            <p>Active Users</p>
            <span className="stat-change positive">+8.2% vs last month</span>
          </div>
        </div>
        <div className="stat-card bookings">
          <div className="stat-icon">
            <i className="fas fa-calendar-check"></i>
          </div>
          <div className="stat-details">
            <h3>{totalBookings}</h3>
            <p>Total Bookings</p>
            <span className="stat-change positive">+15.8% vs last month</span>
          </div>
        </div>
        <div className="stat-card occupancy">
          <div className="stat-icon">
            <i className="fas fa-chart-pie"></i>
          </div>
          <div className="stat-details">
            <h3>{occupancyRate}%</h3>
            <p>Occupancy Rate</p>
            <span className="stat-change neutral">Real-time</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-container large">
          <h3>Revenue & Bookings Trend</h3>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Area yAxisId="left" type="monotone" dataKey="revenue" stackId="1" stroke="#3498db" fill="#3498db" fillOpacity={0.6} />
              <Line yAxisId="right" type="monotone" dataKey="bookings" stroke="#e74c3c" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Slot Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={slotStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {slotStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Hourly Occupancy</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hourlyOccupancy}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="occupancy" fill="#27ae60" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="recent-activity">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon booking">
              <i className="fas fa-car"></i>
            </div>
            <div className="activity-content">
              <p><strong>New booking</strong> - John Doe booked slot A1</p>
              <span>5 minutes ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon payment">
              <i className="fas fa-dollar-sign"></i>
            </div>
            <div className="activity-content">
              <p><strong>Payment received</strong> - $40.00 from Jane Smith</p>
              <span>12 minutes ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon user">
              <i className="fas fa-user-plus"></i>
            </div>
            <div className="activity-content">
              <p><strong>New user registered</strong> - Sarah Wilson</p>
              <span>1 hour ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUserManagement = () => (
    <div className="management-content">
      <div className="management-header">
        <h3>User Management</h3>
        <button className="btn-primary" onClick={() => openModal('user')}>
          <i className="fas fa-plus"></i> Add New User
        </button>
      </div>
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Join Date</th>
              <th>Bookings</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <span className={`status-badge ${user.status}`}>
                    {user.status}
                  </span>
                </td>
                <td>{user.joinDate}</td>
                <td>{user.totalBookings}</td>
                <td className="actions">
                  <button className="btn-edit" onClick={() => openModal('user', user)}>
                    <i className="fas fa-edit"></i>
                  </button>
                  <button className="btn-delete" onClick={() => handleDeleteUser(user.id)}>
                    <i className="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderSlotManagement = () => (
    <div className="management-content">
      <div className="management-header">
        <h3>Parking Slot Management</h3>
        <button className="btn-primary" onClick={() => openModal('slot')}>
          <i className="fas fa-plus"></i> Add New Slot
        </button>
      </div>
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Slot Number</th>
              <th>Location</th>
              <th>Type</th>
              <th>Rate ($/hour)</th>
              <th>Status</th>
              <th>Last Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {parkingSlots.map(slot => (
              <tr key={slot.id}>
                <td><strong>{slot.slotNumber}</strong></td>
                <td>{slot.location}</td>
                <td className={`type-${slot.type}`}>{slot.type}</td>
                <td>${slot.rate}</td>
                <td>
                  <select 
                    value={slot.status} 
                    onChange={(e) => handleUpdateSlotStatus(slot.id, e.target.value)}
                    className={`status-select ${slot.status}`}
                  >
                    <option value="available">Available</option>
                    <option value="occupied">Occupied</option>
                    <option value="reserved">Reserved</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </td>
                <td>{slot.lastUpdated}</td>
                <td className="actions">
                  <button className="btn-edit" onClick={() => openModal('slot', slot)}>
                    <i className="fas fa-edit"></i>
                  </button>
                  <button className="btn-delete">
                    <i className="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderBookingManagement = () => (
    <div className="management-content">
      <div className="management-header">
        <h3>Booking Management</h3>
        <div className="filter-controls">
          <select className="filter-select">
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>User</th>
              <th>Slot</th>
              <th>Vehicle</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Duration</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(booking => (
              <tr key={booking.id}>
                <td>#{booking.id}</td>
                <td>{booking.userName}</td>
                <td><strong>{booking.slotNumber}</strong></td>
                <td>{booking.vehicleNumber}</td>
                <td>{booking.startTime}</td>
                <td>{booking.endTime}</td>
                <td>{booking.duration}</td>
                <td>${booking.amount}</td>
                <td>
                  <select 
                    value={booking.status} 
                    onChange={(e) => handleUpdateBookingStatus(booking.id, e.target.value)}
                    className={`status-select ${booking.status}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td className="actions">
                  <button className="btn-view">
                    <i className="fas fa-eye"></i>
                  </button>
                  <button className="btn-edit">
                    <i className="fas fa-edit"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="settings-content">
      <h3>System Settings</h3>
      <div className="settings-grid">
        <div className="settings-card">
          <h4>Parking Rates</h4>
          <div className="setting-item">
            <label>Regular Rate ($/hour)</label>
            <input type="number" defaultValue="5.00" step="0.25" />
          </div>
          <div className="setting-item">
            <label>Premium Rate ($/hour)</label>
            <input type="number" defaultValue="8.00" step="0.25" />
          </div>
          <div className="setting-item">
            <label>Disabled Rate ($/hour)</label>
            <input type="number" defaultValue="5.00" step="0.25" />
          </div>
        </div>

        <div className="settings-card">
          <h4>Booking Settings</h4>
          <div className="setting-item">
            <label>Maximum Booking Duration (hours)</label>
            <input type="number" defaultValue="24" />
          </div>
          <div className="setting-item">
            <label>Advance Booking Limit (days)</label>
            <input type="number" defaultValue="7" />
          </div>
          <div className="setting-item">
            <label>Cancellation Window (minutes)</label>
            <input type="number" defaultValue="15" />
          </div>
        </div>

        <div className="settings-card">
          <h4>Notification Settings</h4>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked />
              Email notifications for new bookings
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked />
              SMS notifications for payment confirmations
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" />
              Push notifications for slot availability
            </label>
          </div>
        </div>

        <div className="settings-card">
          <h4>System Maintenance</h4>
          <div className="setting-item">
            <button className="btn-warning">
              <i className="fas fa-database"></i>
              Backup Database
            </button>
          </div>
          <div className="setting-item">
            <button className="btn-danger">
              <i className="fas fa-broom"></i>
              Clear Logs
            </button>
          </div>
          <div className="setting-item">
            <button className="btn-info">
              <i className="fas fa-sync"></i>
              Sync Data
            </button>
          </div>
        </div>
      </div>
      <div className="settings-actions">
        <button className="btn-primary">Save Settings</button>
        <button className="btn-secondary">Reset to Defaults</button>
      </div>
    </div>
  );

  return (
    <div className="admin-dashboard-container">
      {/* Sidebar */}
      <div className="admin-sidebar">
        <div className="admin-logo">
          <h2><i className="fas fa-cog"></i> Admin Panel</h2>
        </div>
        <nav className="admin-nav">
          <ul>
            <li className={activeTab === 'dashboard' ? 'active' : ''} 
                onClick={() => setActiveTab('dashboard')}>
              <i className="fas fa-tachometer-alt"></i>
              <span>Dashboard</span>
            </li>
            <li className={activeTab === 'users' ? 'active' : ''} 
                onClick={() => setActiveTab('users')}>
              <i className="fas fa-users"></i>
              <span>Users</span>
            </li>
            <li className={activeTab === 'slots' ? 'active' : ''} 
                onClick={() => setActiveTab('slots')}>
              <i className="fas fa-parking"></i>
              <span>Parking Slots</span>
            </li>
            <li className={activeTab === 'bookings' ? 'active' : ''} 
                onClick={() => setActiveTab('bookings')}>
              <i className="fas fa-calendar-alt"></i>
              <span>Bookings</span>
            </li>
            <li className={activeTab === 'settings' ? 'active' : ''} 
                onClick={() => setActiveTab('settings')}>
              <i className="fas fa-cogs"></i>
              <span>Settings</span>
            </li>
          </ul>
        </nav>
        <div className="admin-footer">
          <p>Smart Parking System</p>
          <small>Version 2.0.1</small>
        </div>
      </div>

      {/* Main Content */}
      <div className="admin-main">
        <div className="admin-header">
          <div className="header-left">
            <h1>
              {activeTab === 'dashboard' && 'Dashboard Overview'}
              {activeTab === 'users' && 'User Management'}
              {activeTab === 'slots' && 'Parking Slot Management'}
              {activeTab === 'bookings' && 'Booking Management'}
              {activeTab === 'settings' && 'System Settings'}
            </h1>
          </div>
          <div className="header-right">
            <div className="current-time">
              <i className="fas fa-clock"></i>
              {currentTime.toLocaleString()}
            </div>
            <div className="admin-profile">
              <i className="fas fa-user-shield"></i>
              <span>Admin</span>
            </div>
          </div>
        </div>

        <div className="admin-content">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'users' && renderUserManagement()}
          {activeTab === 'slots' && renderSlotManagement()}
          {activeTab === 'bookings' && renderBookingManagement()}
          {activeTab === 'settings' && renderSettings()}
        </div>
      </div>

      {/* Modal for Add/Edit forms would go here */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {editingItem ? 'Edit' : 'Add'} {modalType === 'user' ? 'User' : 'Parking Slot'}
              </h3>
              <button className="modal-close" onClick={closeModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              {/* Form content would go here based on modalType */}
              <p>Form for {modalType} management would be implemented here.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;
