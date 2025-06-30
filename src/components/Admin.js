import React, { useState, useEffect } from 'react';
import './Admin.css';
import { LineChart, Line, PieChart, Pie, Tooltip, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from 'recharts';

const lineData = [
  { name: 'Jan', users: 400, revenue: 2400 },
  { name: 'Feb', users: 300, revenue: 2210 },
  { name: 'Mar', users: 500, revenue: 2290 },
  { name: 'Apr', users: 478, revenue: 2000 },
  { name: 'May', users: 589, revenue: 2181 },
];

const pieData = [
  { name: 'Chrome', value: 400 },
  { name: 'Safari', value: 300 },
  { name: 'Firefox', value: 300 },
  { name: 'Others', value: 200 },
];

const tableData = [
  { id: 1, spot: "A1", location: "Block A", status: "Pending" },
  { id: 2, spot: "B3", location: "Block B", status: "Approved" },
  { id: 3, spot: "C5", location: "Block C", status: "Rejected" },
  { id: 4, spot: "D2", location: "Block D", status: "Pending" },
  { id: 5, spot: "E1", location: "Block E", status: "Approved" },
];

function Admin() {
  const [users, setUsers] = useState([]);
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    setUsers([
      { id: 1, name: 'Asha Juma', email: 'asha@example.com' },
      { id: 2, name: 'Said Ramadhani', email: 'said@example.com' }
    ]);

    setSlots([
      { id: 1, slotNumber: 'A1', status: 'Booked' },
      { id: 2, slotNumber: 'A2', status: 'Empty' },
      { id: 3, slotNumber: 'A3', status: 'Booked' }
    ]);
  }, []);

  const bookedSlots = slots.filter(slot => slot.status === 'Booked');

  return (
    <div className="admin-dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Admin Panel</h2>
        <ul>
          <li><strong>👥 Users: {users.length}</strong></li>
          {users.map(user => (
            <li key={user.id}>
              <strong>{user.name}</strong><br />
              <small>{user.email}</small>
            </li>
          ))}
          <li><strong>🚗 Booked Slots: {bookedSlots.length}</strong></li>
          {bookedSlots.map(slot => (
            <li key={slot.id}>Slot {slot.slotNumber}</li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div className="admin-dashboard">
        {/* Top Cards */}
        <div className="top-cards">
          <div className="card"><h3>Total Revenue</h3><p>$250,897</p></div>
          <div className="card"><h3>Total Users</h3><p>{users.length}</p></div>
          <div className="card"><h3>Requests</h3><p>511</p></div>
          <div className="card"><h3>Parking Spots</h3><p>{slots.length}</p></div>
        </div>

        {/* Charts */}
        <div className="charts-section">
          <div className="line-chart">
            <h4>Revenue Overview</h4>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#8884d8" />
                <Line type="monotone" dataKey="users" stroke="#82ca9d" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="pie-chart">
            <h4>Browser Usage</h4>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={100} fill="#8884d8" label />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Table */}
        <div className="table-section">
          <h4>Spot Requests</h4>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Spot</th>
                  <th>Location</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map(item => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.spot}</td>
                    <td>{item.location}</td>
                    <td><span className={`status ${item.status.toLowerCase()}`}>{item.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin;
