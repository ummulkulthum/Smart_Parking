import React, { useState, useEffect } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import "./Dashboard.css";

const initialSlots = Array.from({ length: 11 }, (_, i) => ({
  id: String.fromCharCode(65 + i), // A-K
  status: i === 2 || i === 5 ? "reserved" : "empty", // C na F ni reserved
  bookingInfo: null,
}));

// Mock data for analytics
const occupancyData = [
  { time: '8:00', occupied: 3, total: 11 },
  { time: '10:00', occupied: 7, total: 11 },
  { time: '12:00', occupied: 9, total: 11 },
  { time: '14:00', occupied: 6, total: 11 },
  { time: '16:00', occupied: 8, total: 11 },
  { time: '18:00', occupied: 4, total: 11 },
  { time: '20:00', occupied: 2, total: 11 },
];

const revenueData = [
  { month: 'Jan', revenue: 2400, bookings: 45 },
  { month: 'Feb', revenue: 2100, bookings: 38 },
  { month: 'Mar', revenue: 2800, bookings: 52 },
  { month: 'Apr', revenue: 3200, bookings: 61 },
  { month: 'May', revenue: 2900, bookings: 48 },
  { month: 'Jun', revenue: 3500, bookings: 67 },
];

const slotStatusData = [
  { name: 'Occupied', value: 4, color: '#e74c3c' },
  { name: 'Available', value: 5, color: '#27ae60' },
  { name: 'Reserved', value: 2, color: '#f39c12' },
];

const recentActivities = [
  { id: 1, action: 'Slot A booked', user: 'John Doe', time: '2 minutes ago', type: 'booking' },
  { id: 2, action: 'Payment received', user: 'Jane Smith', time: '5 minutes ago', type: 'payment' },
  { id: 3, action: 'Slot B vacated', user: 'Mike Johnson', time: '8 minutes ago', type: 'checkout' },
  { id: 4, action: 'Slot C reserved', user: 'Sarah Wilson', time: '12 minutes ago', type: 'reservation' },
  { id: 5, action: 'Payment received', user: 'David Brown', time: '15 minutes ago', type: 'payment' },
];

const Dashboard = () => {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [slots, setSlots] = useState(initialSlots);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [disableCancel, setDisableCancel] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (selectedSlot && selectedSlot.status === "booked") {
      const diff = Date.now() - new Date(selectedSlot.bookingInfo.createdAt).getTime();
      const timeout = 3 * 60 * 1000 - diff;
      if (timeout > 0) {
        const timer = setTimeout(() => {
          setDisableCancel(true);
        }, timeout);
        return () => clearTimeout(timer);
      } else {
        setDisableCancel(true);
      }
    }
  }, [selectedSlot]);

  const handleSlotClick = (slot) => {
    setSelectedSlot(slot);
    setDisableCancel(false);
  };

  const cancelBooking = (slotId) => {
    const updated = slots.map((slot) =>
      slot.id === slotId
        ? { ...slot, status: "empty", bookingInfo: null }
        : slot
    );
    setSlots(updated);
    setSelectedSlot(updated.find((s) => s.id === slotId));
  };

  // Calculate statistics
  const bookedSlots = slots.filter(slot => slot.status === 'booked').length;
  const availableSlots = slots.filter(slot => slot.status === 'empty').length;
  const reservedSlots = slots.filter(slot => slot.status === 'reserved').length;
  const occupancyRate = ((bookedSlots + reservedSlots) / slots.length * 100).toFixed(1);

  return (
    <div className="dashboard-body">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo"><h2>Smart Parking</h2></div>
        <ul className="menu">
          <li className={activeMenu === "dashboard" ? "active" : ""} onClick={() => setActiveMenu("dashboard")}>
            <a href="#"><i className="fas fa-tachometer-alt"></i><span>Dashboard</span></a>
          </li>
          <li className={activeMenu === "parkingSlots" ? "active" : ""} onClick={() => setActiveMenu("parkingSlots")}>
            <a href="#"><i className="fas fa-parking"></i><span>Parking Slots</span></a>
          </li>
          <li className={activeMenu === "analytics" ? "active" : ""} onClick={() => setActiveMenu("analytics")}>
            <a href="#"><i className="fas fa-chart-bar"></i><span>Analytics</span></a>
          </li>
          <li className={activeMenu === "paymentHistory" ? "active" : ""} onClick={() => setActiveMenu("paymentHistory")}>
            <a href="#"><i className="fas fa-history"></i><span>Payment History</span></a>
          </li>
          <li className={activeMenu === "booking" ? "active" : ""} onClick={() => setActiveMenu("booking")}>
            <a href="#"><i className="fas fa-book"></i><span>Booking</span></a>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main--content">
        <div className="header--wrapper">
          <div className="header--title">
            <h2>
              {activeMenu === "dashboard" && "Dashboard Overview"}
              {activeMenu === "parkingSlots" && "Parking Slots"}
              {activeMenu === "analytics" && "Analytics & Reports"}
              {activeMenu === "paymentHistory" && "Payment History"}
              {activeMenu === "booking" && "Booking Management"}
            </h2>
            <div className="current-time">
              {currentTime.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Dashboard Overview */}
        {activeMenu === "dashboard" && (
          <div className="dashboard-overview">
            {/* Statistics Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon occupied">
                  <i className="fas fa-car"></i>
                </div>
                <div className="stat-details">
                  <h3>{bookedSlots}</h3>
                  <p>Occupied Slots</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon available">
                  <i className="fas fa-parking"></i>
                </div>
                <div className="stat-details">
                  <h3>{availableSlots}</h3>
                  <p>Available Slots</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon reserved">
                  <i className="fas fa-clock"></i>
                </div>
                <div className="stat-details">
                  <h3>{reservedSlots}</h3>
                  <p>Reserved Slots</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon occupancy">
                  <i className="fas fa-percentage"></i>
                </div>
                <div className="stat-details">
                  <h3>{occupancyRate}%</h3>
                  <p>Occupancy Rate</p>
                </div>
              </div>
            </div>

            {/* Charts Row */}
            <div className="charts-row">
              <div className="chart-container">
                <h3>Today's Occupancy</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={occupancyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="occupied" stroke="#e74c3c" strokeWidth={2} />
                  </LineChart>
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
            </div>

            {/* Recent Activity */}
            <div className="activity-section">
              <h3>Recent Activity</h3>
              <div className="activity-feed">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className={`activity-item ${activity.type}`}>
                    <div className="activity-icon">
                      <i className={`fas ${
                        activity.type === 'booking' ? 'fa-car' :
                        activity.type === 'payment' ? 'fa-dollar-sign' :
                        activity.type === 'checkout' ? 'fa-sign-out-alt' :
                        'fa-clock'
                      }`}></i>
                    </div>
                    <div className="activity-content">
                      <p><strong>{activity.action}</strong> by {activity.user}</p>
                      <span className="activity-time">{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeMenu === "analytics" && (
          <div className="analytics-section">
            <div className="charts-row">
              <div className="chart-container full-width">
                <h3>Revenue & Bookings Trend</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Bar yAxisId="left" dataKey="revenue" fill="#3498db" name="Revenue ($)" />
                    <Bar yAxisId="right" dataKey="bookings" fill="#2ecc71" name="Bookings" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="analytics-summary">
              <div className="summary-card">
                <h4>Total Revenue (This Month)</h4>
                <p className="summary-value">$3,500</p>
                <span className="summary-change positive">+12.5% from last month</span>
              </div>
              <div className="summary-card">
                <h4>Average Daily Bookings</h4>
                <p className="summary-value">18</p>
                <span className="summary-change positive">+8.2% from last month</span>
              </div>
              <div className="summary-card">
                <h4>Peak Hour</h4>
                <p className="summary-value">12:00 PM</p>
                <span className="summary-change neutral">Consistent</span>
              </div>
            </div>
          </div>
        )}

        {/* Parking Slots Tab */}
        {activeMenu === "parkingSlots" && (
          <div className="slots-container">
            {slots.map((slot) => (
              <div
                key={slot.id}
                className="slot-card"
                onClick={() => handleSlotClick(slot)}
                style={{ cursor: "pointer" }}
              >
                <h3>Slot {slot.id}</h3>
                <div className="status-options">
                  <div className={`status-badge ${slot.status}`}>
                    {slot.status.toUpperCase()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Slot Details */}
        {selectedSlot && (
          <div className="slot-details">
            <h3>Details for Slot {selectedSlot.id}</h3>

            {selectedSlot.status === "booked" && selectedSlot.bookingInfo ? (
              <div>
                <p><strong>Name:</strong> {selectedSlot.bookingInfo.name}</p>
                <p><strong>Date:</strong> {selectedSlot.bookingInfo.date}</p>
                <p><strong>Start Time:</strong> {selectedSlot.bookingInfo.startTime}</p>
                <p><strong>End Time:</strong> {selectedSlot.bookingInfo.endTime}</p>
                <p><strong>Vehicle Number:</strong> {selectedSlot.bookingInfo.vehicleNumber}</p>
                <p><strong>Payment:</strong> {selectedSlot.bookingInfo.paymentDone ? "Paid" : "Unpaid"}</p>
                <button onClick={() => cancelBooking(selectedSlot.id)} disabled={disableCancel}>
                  Cancel Booking
                </button>
                {disableCancel && (
                  <p style={{ color: "red" }}>
                    Cancellation not allowed after 3 minutes.
                  </p>
                )}
              </div>
            ) : selectedSlot.status === "empty" ? (
              <div>
                <p>This slot is currently empty.</p>
                <h4>Fill in booking details:</h4>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.target;
                    const name = form.name.value.trim();
                    const vehicleNumber = form.vehicleNumber.value.trim();
                    const date = form.date.value;
                    const startTime = form.startTime.value;
                    const endTime = form.endTime.value;

                    if(!name || !vehicleNumber || !date || !startTime || !endTime){
                      alert("Please fill all fields");
                      return;
                    }

                    const updated = slots.map((slot) =>
                      slot.id === selectedSlot.id
                        ? {
                            ...slot,
                            status: "booked",
                            bookingInfo: {
                              name,
                              vehicleNumber,
                              date,
                              startTime,
                              endTime,
                              createdAt: new Date().toISOString(),
                              paymentDone: true,
                            },
                          }
                        : slot
                    );
                    setSlots(updated);
                    setSelectedSlot(updated.find((s) => s.id === selectedSlot.id));
                    form.reset();
                  }}
                >
                  <label>
                    Full Name:
                    <input type="text" name="name" required />
                  </label>
                  <label>
                    Vehicle Number:
                    <input type="text" name="vehicleNumber" required />
                  </label>
                  <label>
                    Booking Date:
                    <input type="date" name="date" required />
                  </label>
                  <label>
                    Start Time:
                    <input type="time" name="startTime" required />
                  </label>
                  <label>
                    End Time:
                    <input type="time" name="endTime" required />
                  </label>
                  <button type="submit">Book This Slot</button>
                </form>
              </div>
            ) : (
              <p>This slot is reserved.</p>
            )}
          </div>
        )}

        {/* Payment History Tab */}
        {activeMenu === "paymentHistory" && (
          <div className="payment-history">
            <div className="payment-summary">
              <div className="summary-card">
                <h4>Total Payments</h4>
                <p className="summary-value">$8,750</p>
                <span className="summary-change positive">+15.2% this month</span>
              </div>
              <div className="summary-card">
                <h4>Pending Payments</h4>
                <p className="summary-value">$240</p>
                <span className="summary-change neutral">3 transactions</span>
              </div>
              <div className="summary-card">
                <h4>Average Transaction</h4>
                <p className="summary-value">$45</p>
                <span className="summary-change positive">+8% from last month</span>
              </div>
            </div>

            <div className="payment-table">
              <h3>Recent Transactions</h3>
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Transaction ID</th>
                    <th>Slot</th>
                    <th>Duration</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>2024-01-15</td>
                    <td>#TXN001</td>
                    <td>A1</td>
                    <td>2 hours</td>
                    <td>$20.00</td>
                    <td><span className="status-badge paid">Paid</span></td>
                  </tr>
                  <tr>
                    <td>2024-01-15</td>
                    <td>#TXN002</td>
                    <td>B3</td>
                    <td>4 hours</td>
                    <td>$40.00</td>
                    <td><span className="status-badge paid">Paid</span></td>
                  </tr>
                  <tr>
                    <td>2024-01-14</td>
                    <td>#TXN003</td>
                    <td>C2</td>
                    <td>1.5 hours</td>
                    <td>$15.00</td>
                    <td><span className="status-badge pending">Pending</span></td>
                  </tr>
                  <tr>
                    <td>2024-01-14</td>
                    <td>#TXN004</td>
                    <td>D1</td>
                    <td>3 hours</td>
                    <td>$30.00</td>
                    <td><span className="status-badge paid">Paid</span></td>
                  </tr>
                  <tr>
                    <td>2024-01-13</td>
                    <td>#TXN005</td>
                    <td>E4</td>
                    <td>6 hours</td>
                    <td>$60.00</td>
                    <td><span className="status-badge paid">Paid</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Booking Tab */}
        {activeMenu === "booking" && (
          <div className="booking-view">
            <h3>📌 Booked Slots</h3>
            <div className="slot-list">
              {slots.filter((slot) => slot.status === "booked").length === 0 && (
                <p>No slots booked.</p>
              )}
              {slots
                .filter((slot) => slot.status === "booked")
                .map((slot) => (
                  <div key={slot.id} className="slot-item">
                    <h4>Slot {slot.id}</h4>
                    <p><strong>Name:</strong> {slot.bookingInfo?.name}</p>
                    <p><strong>Date:</strong> {slot.bookingInfo?.date}</p>
                    <p><strong>Start:</strong> {slot.bookingInfo?.startTime}</p>
                    <p><strong>End:</strong> {slot.bookingInfo?.endTime}</p>
                    <p><strong>Vehicle Number:</strong> {slot.bookingInfo?.vehicleNumber}</p>
                    <p><strong>Payment:</strong> {slot.bookingInfo?.paymentDone ? "Paid" : "Unpaid"}</p>
                  </div>
                ))}
            </div>

            <h3 style={{ marginTop: "30px" }}>📌 Reserved Slots</h3>
            <div className="slot-list">
              {slots.filter((slot) => slot.status === "reserved").length === 0 && (
                <p>No slots reserved.</p>
              )}
              {slots
                .filter((slot) => slot.status === "reserved")
                .map((slot) => (
                  <div key={slot.id} className="slot-item">
                    <h4>Slot {slot.id}</h4>
                    <p>This slot is currently reserved.</p>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
