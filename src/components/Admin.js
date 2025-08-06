import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';
import {
  LineChart, Line, PieChart, Pie, BarChart, Bar, Tooltip,
  XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer, Cell
} from 'recharts';
import { 
  FaSearch, FaDownload, FaFilter, FaUsers, FaCar, FaParking, 
  FaDollarSign, FaChartLine, FaSignOutAlt, FaTachometerAlt,
  FaEdit, FaTrash, FaEye, FaPlus, FaRefresh
} from 'react-icons/fa';

// Custom hooks for data management
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
};

// Utility functions
const generateId = () => Math.random().toString(36).substr(2, 9);

const exportToCSV = (data, filename) => {
  const csvContent = [
    Object.keys(data[0]).join(','),
    ...data.map(row => Object.values(row).join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const Admin = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const navigate = useNavigate();

  // Enhanced data with localStorage persistence
  const [drivers, setDrivers] = useLocalStorage('admin_drivers', [
    {
      id: 1,
      name: "Fatma Mohamed",
      email: "fatma.mohamed@email.com",
      phone: "+255 123 456 789",
      slot: "A1",
      entryTime: "2025-01-22T09:00",
      exitTime: "2025-01-22T11:30",
      totalHours: 2.5,
      cost: 12.50,
      vehicleNumber: "T123ABC",
      status: "active"
    },
    {
      id: 2,
      name: "Ali Bakari",
      email: "ali.bakari@email.com",
      phone: "+255 987 654 321",
      slot: "A3",
      entryTime: "2025-01-22T10:15",
      exitTime: "2025-01-22T13:00",
      totalHours: 2.75,
      cost: 13.75,
      vehicleNumber: "T456DEF",
      status: "completed"
    },
    {
      id: 3,
      name: "Zainab Salim",
      email: "zainab.salim@email.com",
      phone: "+255 555 123 456",
      slot: "A5",
      entryTime: "2025-01-22T08:00",
      exitTime: "2025-01-22T10:00",
      totalHours: 2.0,
      cost: 10.00,
      vehicleNumber: "T789GHI",
      status: "completed"
    },
    {
      id: 4,
      name: "Hassan Omar",
      email: "hassan.omar@email.com",
      phone: "+255 777 888 999",
      slot: "B2",
      entryTime: "2025-01-22T14:30",
      exitTime: null,
      totalHours: 0,
      cost: 0,
      vehicleNumber: "T321JKL",
      status: "active"
    }
  ]);

  const [slots, setSlots] = useLocalStorage('admin_slots', [
    { 
      id: 1, 
      slotNumber: 'A1', 
      status: 'Booked', 
      bookedBy: 'Fatma Mohamed', 
      startTime: '09:00', 
      endTime: '11:30',
      vehicleNumber: 'T123ABC',
      location: 'Ground Floor - Zone A',
      hourlyRate: 5.00
    },
    { 
      id: 2, 
      slotNumber: 'A2', 
      status: 'Empty',
      location: 'Ground Floor - Zone A',
      hourlyRate: 5.00
    },
    { 
      id: 3, 
      slotNumber: 'A3', 
      status: 'Reserved', 
      bookedBy: 'Ali Bakari', 
      startTime: '10:15', 
      endTime: '13:00',
      vehicleNumber: 'T456DEF',
      location: 'Ground Floor - Zone A',
      hourlyRate: 5.00
    },
    { 
      id: 4, 
      slotNumber: 'A4', 
      status: 'Empty',
      location: 'Ground Floor - Zone A',
      hourlyRate: 5.00
    },
    { 
      id: 5, 
      slotNumber: 'A5', 
      status: 'Maintenance',
      location: 'Ground Floor - Zone A',
      hourlyRate: 5.00
    },
    { 
      id: 6, 
      slotNumber: 'B1', 
      status: 'Empty',
      location: 'First Floor - Zone B',
      hourlyRate: 6.00
    },
    { 
      id: 7, 
      slotNumber: 'B2', 
      status: 'Booked',
      bookedBy: 'Hassan Omar',
      startTime: '14:30',
      endTime: '16:30',
      vehicleNumber: 'T321JKL',
      location: 'First Floor - Zone B',
      hourlyRate: 6.00
    },
    { 
      id: 8, 
      slotNumber: 'B3', 
      status: 'Empty',
      location: 'First Floor - Zone B',
      hourlyRate: 6.00
    }
  ]);

  // Enhanced analytics data
  const usageData = useMemo(() => [
    { name: 'Week 1', usage: 65, revenue: 325, occupancy: 75 },
    { name: 'Week 2', usage: 78, revenue: 450, occupancy: 85 },
    { name: 'Week 3', usage: 82, revenue: 520, occupancy: 90 },
    { name: 'Week 4', usage: 95, revenue: 640, occupancy: 95 },
    { name: 'Week 5', usage: 88, revenue: 580, occupancy: 88 },
    { name: 'Week 6', usage: 92, revenue: 610, occupancy: 92 }
  ], []);

  const slotStatusData = useMemo(() => {
    const statusCounts = slots.reduce((acc, slot) => {
      acc[slot.status] = (acc[slot.status] || 0) + 1;
      return acc;
    }, {});

    const colors = {
      'Booked': '#ff6b6b',
      'Empty': '#51cf66',
      'Reserved': '#ffd43b',
      'Maintenance': '#868e96'
    };

    return Object.entries(statusCounts).map(([status, count]) => ({
      name: status,
      value: count,
      color: colors[status] || '#339af0'
    }));
  }, [slots]);

  const hourlyRevenueData = useMemo(() => [
    { hour: '08:00', revenue: 45, bookings: 9 },
    { hour: '09:00', revenue: 65, bookings: 13 },
    { hour: '10:00', revenue: 80, bookings: 16 },
    { hour: '11:00', revenue: 75, bookings: 15 },
    { hour: '12:00', revenue: 90, bookings: 18 },
    { hour: '13:00', revenue: 85, bookings: 17 },
    { hour: '14:00', revenue: 70, bookings: 14 },
    { hour: '15:00', revenue: 60, bookings: 12 },
    { hour: '16:00', revenue: 55, bookings: 11 },
    { hour: '17:00', revenue: 40, bookings: 8 }
  ], []);

  // Computed values
  const stats = useMemo(() => {
    const bookedSlots = slots.filter(s => s.status === 'Booked');
    const emptySlots = slots.filter(s => s.status === 'Empty');
    const reservedSlots = slots.filter(s => s.status === 'Reserved');
    const maintenanceSlots = slots.filter(s => s.status === 'Maintenance');
    
    const totalRevenue = drivers.reduce((sum, driver) => sum + (driver.cost || 0), 0);
    const activeDrivers = drivers.filter(d => d.status === 'active');
    const occupancyRate = ((bookedSlots.length + reservedSlots.length) / slots.length * 100).toFixed(1);

    return {
      totalSlots: slots.length,
      bookedSlots: bookedSlots.length,
      emptySlots: emptySlots.length,
      reservedSlots: reservedSlots.length,
      maintenanceSlots: maintenanceSlots.length,
      totalRevenue: totalRevenue.toFixed(2),
      totalDrivers: drivers.length,
      activeDrivers: activeDrivers.length,
      occupancyRate
    };
  }, [slots, drivers]);

  // Filtered data based on search and filter
  const filteredDrivers = useMemo(() => {
    return drivers.filter(driver => {
      const matchesSearch = driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          driver.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          driver.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterStatus === 'all' || driver.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [drivers, searchTerm, filterStatus]);

  const filteredSlots = useMemo(() => {
    return slots.filter(slot => {
      const matchesSearch = slot.slotNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (slot.bookedBy && slot.bookedBy.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesFilter = filterStatus === 'all' || slot.status.toLowerCase() === filterStatus.toLowerCase();
      return matchesSearch && matchesFilter;
    });
  }, [slots, searchTerm, filterStatus]);

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Event handlers
  const handleRefresh = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsLoading(false);
    }, 1000);
  }, []);

  const downloadReport = useCallback((type) => {
    setIsLoading(true);
    setTimeout(() => {
      const timestamp = new Date().toISOString().split('T')[0];
      
      if (type === 'drivers') {
        exportToCSV(drivers, `drivers-report-${timestamp}.csv`);
      } else if (type === 'slots') {
        exportToCSV(slots, `slots-report-${timestamp}.csv`);
      } else {
        // Combined report
        const combinedData = {
          stats,
          drivers: drivers.length,
          slots: slots.length,
          revenue: stats.totalRevenue,
          occupancy: stats.occupancyRate,
          lastUpdated: lastUpdated.toISOString()
        };
        exportToCSV([combinedData], `admin-dashboard-report-${timestamp}.csv`);
      }
      setIsLoading(false);
    }, 500);
  }, [drivers, slots, stats, lastUpdated]);

  const handleLogout = useCallback(() => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('admin_session');
      navigate('/');
    }
  }, [navigate]);

  const handleSlotAction = useCallback((slotId, action) => {
    setSlots(prevSlots => 
      prevSlots.map(slot => 
        slot.id === slotId 
          ? { ...slot, status: action === 'free' ? 'Empty' : 'Maintenance' }
          : slot
      )
    );
  }, [setSlots]);

  return (
    <div className="admin-dashboard-container">
      <div className="sidebar">
        <div className="sidebar-header">
          <h2><FaTachometerAlt /> Admin Panel</h2>
          <div className="last-updated">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </div>
        </div>
        
        <nav className="sidebar-nav">
          <ul>
            <li 
              className={activeSection === 'dashboard' ? 'active' : ''}
              onClick={() => setActiveSection('dashboard')}
            >
              <FaTachometerAlt /> Dashboard
            </li>
            <li 
              className={activeSection === 'slots' ? 'active' : ''}
              onClick={() => setActiveSection('slots')}
            >
              <FaParking /> Parking Slots
              <span className="badge">{stats.bookedSlots}</span>
            </li>
            <li 
              className={activeSection === 'drivers' ? 'active' : ''}
              onClick={() => setActiveSection('drivers')}
            >
              <FaUsers /> Drivers
              <span className="badge">{stats.activeDrivers}</span>
            </li>
            <li 
              className={activeSection === 'analytics' ? 'active' : ''}
              onClick={() => setActiveSection('analytics')}
            >
              <FaChartLine /> Analytics
            </li>
          </ul>
        </nav>

        <div className="sidebar-actions">
          <button onClick={handleRefresh} className="refresh-btn" disabled={isLoading}>
            <FaRefresh className={isLoading ? 'spinning' : ''} /> Refresh
          </button>
          <button onClick={() => downloadReport('combined')} className="download-btn">
            <FaDownload /> Export Report
          </button>
          <button onClick={handleLogout} className="logout-btn">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      <div className="admin-dashboard">
        {/* Header with search and filters */}
        <div className="dashboard-header">
          <h1>
            {activeSection === 'dashboard' && 'Dashboard Overview'}
            {activeSection === 'slots' && 'Parking Slots Management'}
            {activeSection === 'drivers' && 'Drivers Management'}
            {activeSection === 'analytics' && 'Analytics & Reports'}
          </h1>
          
          {(activeSection === 'slots' || activeSection === 'drivers') && (
            <div className="header-controls">
              <div className="search-box">
                <FaSearch />
                <input
                  type="text"
                  placeholder={`Search ${activeSection}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="filter-box">
                <FaFilter />
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                  <option value="all">All Status</option>
                  {activeSection === 'drivers' && (
                    <>
                      <option value="active">Active</option>
                      <option value="completed">Completed</option>
                    </>
                  )}
                  {activeSection === 'slots' && (
                    <>
                      <option value="empty">Empty</option>
                      <option value="booked">Booked</option>
                      <option value="reserved">Reserved</option>
                      <option value="maintenance">Maintenance</option>
                    </>
                  )}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Dashboard Overview */}
        {activeSection === 'dashboard' && (
          <>
            <div className="stats-grid">
              <div className="stat-card revenue">
                <div className="stat-icon">
                  <FaDollarSign />
                </div>
                <div className="stat-content">
                  <h3>Total Revenue</h3>
                  <p>${stats.totalRevenue}</p>
                  <span className="stat-trend positive">+12.5%</span>
                </div>
              </div>
              
              <div className="stat-card drivers">
                <div className="stat-icon">
                  <FaUsers />
                </div>
                <div className="stat-content">
                  <h3>Active Drivers</h3>
                  <p>{stats.activeDrivers}/{stats.totalDrivers}</p>
                  <span className="stat-trend positive">+5.2%</span>
                </div>
              </div>
              
              <div className="stat-card slots">
                <div className="stat-icon">
                  <FaParking />
                </div>
                <div className="stat-content">
                  <h3>Occupancy Rate</h3>
                  <p>{stats.occupancyRate}%</p>
                  <span className="stat-trend neutral">-2.1%</span>
                </div>
              </div>
              
              <div className="stat-card bookings">
                <div className="stat-icon">
                  <FaCar />
                </div>
                <div className="stat-content">
                  <h3>Booked Slots</h3>
                  <p>{stats.bookedSlots}/{stats.totalSlots}</p>
                  <span className="stat-trend positive">+8.3%</span>
                </div>
              </div>
            </div>

            <div className="charts-section">
              <div className="chart-container">
                <div className="chart-header">
                  <h4>Weekly Usage Trend</h4>
                  <div className="chart-actions">
                    <button onClick={() => downloadReport('usage')}>
                      <FaDownload /> Export
                    </button>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={usageData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                      }} 
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="usage" 
                      stroke="#8884d8" 
                      strokeWidth={3}
                      dot={{ fill: '#8884d8', strokeWidth: 2, r: 4 }}
                      name="Usage Hours"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="occupancy" 
                      stroke="#82ca9d" 
                      strokeWidth={3}
                      dot={{ fill: '#82ca9d', strokeWidth: 2, r: 4 }}
                      name="Occupancy %"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-container">
                <div className="chart-header">
                  <h4>Slot Status Distribution</h4>
                </div>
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

            <div className="recent-activity">
              <div className="activity-header">
                <h4>Recent Activity</h4>
                <span className="activity-count">{drivers.slice(0, 5).length} recent</span>
              </div>
              <div className="activity-list">
                {drivers.slice(0, 5).map(driver => (
                  <div key={driver.id} className="activity-item">
                    <div className="activity-avatar">
                      {driver.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="activity-details">
                      <p><strong>{driver.name}</strong> {driver.status === 'active' ? 'parked in' : 'left'} slot <strong>{driver.slot}</strong></p>
                      <span className="activity-time">
                        {new Date(driver.entryTime).toLocaleString()}
                      </span>
                    </div>
                    <div className={`activity-status ${driver.status}`}>
                      {driver.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Slots Management */}
        {activeSection === 'slots' && (
          <div className="slots-section">
            <div className="section-header">
              <div className="section-stats">
                <div className="stat-chip booked">Booked: {stats.bookedSlots}</div>
                <div className="stat-chip empty">Empty: {stats.emptySlots}</div>
                <div className="stat-chip reserved">Reserved: {stats.reservedSlots}</div>
                <div className="stat-chip maintenance">Maintenance: {stats.maintenanceSlots}</div>
              </div>
              <button onClick={() => downloadReport('slots')} className="export-btn">
                <FaDownload /> Export Slots Data
              </button>
            </div>

            <div className="slots-grid">
              {filteredSlots.map(slot => (
                <div key={slot.id} className={`slot-card ${slot.status.toLowerCase()}`}>
                  <div className="slot-header">
                    <h3>Slot {slot.slotNumber}</h3>
                    <span className={`status-badge ${slot.status.toLowerCase()}`}>
                      {slot.status}
                    </span>
                  </div>
                  
                  <div className="slot-details">
                    <p><strong>Location:</strong> {slot.location}</p>
                    <p><strong>Hourly Rate:</strong> ${slot.hourlyRate}</p>
                    
                    {slot.status !== 'Empty' && slot.bookedBy && (
                      <>
                        <p><strong>Booked By:</strong> {slot.bookedBy}</p>
                        <p><strong>Vehicle:</strong> {slot.vehicleNumber}</p>
                        <p><strong>Time:</strong> {slot.startTime} - {slot.endTime}</p>
                      </>
                    )}
                  </div>
                  
                  <div className="slot-actions">
                    <button className="action-btn view">
                      <FaEye /> View
                    </button>
                    {slot.status === 'Booked' && (
                      <button 
                        className="action-btn free"
                        onClick={() => handleSlotAction(slot.id, 'free')}
                      >
                        Free Slot
                      </button>
                    )}
                    {slot.status === 'Empty' && (
                      <button 
                        className="action-btn maintenance"
                        onClick={() => handleSlotAction(slot.id, 'maintenance')}
                      >
                        Maintenance
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Drivers Management */}
        {activeSection === 'drivers' && (
          <div className="drivers-section">
            <div className="section-header">
              <div className="section-stats">
                <div className="stat-chip active">Active: {stats.activeDrivers}</div>
                <div className="stat-chip completed">Completed: {drivers.filter(d => d.status === 'completed').length}</div>
              </div>
              <button onClick={() => downloadReport('drivers')} className="export-btn">
                <FaDownload /> Export Drivers Data
              </button>
            </div>

            <div className="drivers-table-container">
              <table className="drivers-table">
                <thead>
                  <tr>
                    <th>Driver</th>
                    <th>Contact</th>
                    <th>Vehicle</th>
                    <th>Slot</th>
                    <th>Duration</th>
                    <th>Cost</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDrivers.map(driver => (
                    <tr key={driver.id}>
                      <td>
                        <div className="driver-info">
                          <div className="driver-avatar">
                            {driver.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <strong>{driver.name}</strong>
                            <br />
                            <small>{driver.email}</small>
                          </div>
                        </div>
                      </td>
                      <td>{driver.phone}</td>
                      <td>
                        <strong>{driver.vehicleNumber}</strong>
                      </td>
                      <td>
                        <span className="slot-badge">{driver.slot}</span>
                      </td>
                      <td>
                        <div className="time-info">
                          <div>
                            <strong>In:</strong> {new Date(driver.entryTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </div>
                          {driver.exitTime && (
                            <div>
                              <strong>Out:</strong> {new Date(driver.exitTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                            </div>
                          )}
                          {driver.totalHours > 0 && (
                            <div className="duration">{driver.totalHours}h</div>
                          )}
                        </div>
                      </td>
                      <td>
                        <strong>${driver.cost.toFixed(2)}</strong>
                      </td>
                      <td>
                        <span className={`status-badge ${driver.status}`}>
                          {driver.status}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button className="action-btn view" title="View Details">
                            <FaEye />
                          </button>
                          <button className="action-btn edit" title="Edit">
                            <FaEdit />
                          </button>
                          <button className="action-btn delete" title="Delete">
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Analytics Section */}
        {activeSection === 'analytics' && (
          <div className="analytics-section">
            <div className="analytics-grid">
              <div className="chart-container full-width">
                <div className="chart-header">
                  <h4>Revenue Trend</h4>
                  <div className="chart-actions">
                    <button onClick={() => downloadReport('revenue')}>
                      <FaDownload /> Export
                    </button>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={usageData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                      }} 
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#ff6b6b" 
                      strokeWidth={3}
                      dot={{ fill: '#ff6b6b', strokeWidth: 2, r: 5 }}
                      name="Revenue ($)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-container">
                <div className="chart-header">
                  <h4>Hourly Revenue Distribution</h4>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={hourlyRevenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="hour" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#8884d8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-container">
                <div className="chart-header">
                  <h4>Hourly Bookings</h4>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={hourlyRevenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="hour" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip />
                    <Bar dataKey="bookings" fill="#82ca9d" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="analytics-summary">
              <h4>Analytics Summary</h4>
              <div className="summary-grid">
                <div className="summary-item">
                  <h5>Peak Hours</h5>
                  <p>12:00 - 14:00</p>
                  <span>Highest revenue period</span>
                </div>
                <div className="summary-item">
                  <h5>Average Session</h5>
                  <p>2.3 hours</p>
                  <span>Per parking session</span>
                </div>
                <div className="summary-item">
                  <h5>Monthly Growth</h5>
                  <p>+15.2%</p>
                  <span>Revenue increase</span>
                </div>
                <div className="summary-item">
                  <h5>Customer Retention</h5>
                  <p>78%</p>
                  <span>Return rate</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
