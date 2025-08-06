import React, { 
  useState, 
  useEffect, 
  useMemo, 
  useCallback, 
  useRef, 
  useReducer,
  createContext,
  useContext,
  memo,
  lazy,
  Suspense
} from 'react';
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

// React Context for Admin Dashboard
const AdminContext = createContext();

// Custom Hook for Admin Context
const useAdminContext = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdminContext must be used within AdminProvider');
  }
  return context;
};

// Reducer for complex state management
const adminReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ACTIVE_SECTION':
      return { ...state, activeSection: action.payload };
    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload };
    case 'SET_FILTER_STATUS':
      return { ...state, filterStatus: action.payload };
    case 'UPDATE_DRIVERS':
      return { ...state, drivers: action.payload };
    case 'UPDATE_SLOTS':
      return { ...state, slots: action.payload };
    case 'SET_LAST_UPDATED':
      return { ...state, lastUpdated: action.payload };
    case 'RESET_FILTERS':
      return { ...state, searchTerm: '', filterStatus: 'all' };
    default:
      return state;
  }
};

// Custom React Hook for localStorage with error handling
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

// Custom React Hook for data fetching simulation
const useDataFetch = (dataType, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock data based on type
      const mockData = {
        analytics: [
          { name: 'Week 1', usage: 65, revenue: 325, occupancy: 75 },
          { name: 'Week 2', usage: 78, revenue: 450, occupancy: 85 },
          { name: 'Week 3', usage: 82, revenue: 520, occupancy: 90 },
          { name: 'Week 4', usage: 95, revenue: 640, occupancy: 95 },
        ],
        hourlyData: [
          { hour: '08:00', revenue: 45, bookings: 9 },
          { hour: '09:00', revenue: 65, bookings: 13 },
          { hour: '10:00', revenue: 80, bookings: 16 },
          { hour: '11:00', revenue: 75, bookings: 15 },
        ]
      };
      
      setData(mockData[dataType] || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, dependencies);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};

// Custom React Hook for real-time updates
const useRealTimeUpdates = (interval = 30000) => {
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const intervalRef = useRef();

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setLastUpdated(new Date());
    }, interval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [interval]);

  const forceUpdate = useCallback(() => {
    setLastUpdated(new Date());
  }, []);

  return { lastUpdated, forceUpdate };
};

// React.memo optimized components
const StatCard = memo(({ icon: Icon, title, value, trend, type, onClick }) => (
  <div className={`stat-card ${type}`} onClick={onClick}>
    <div className="stat-icon">
      <Icon />
    </div>
    <div className="stat-content">
      <h3>{title}</h3>
      <p>{value}</p>
      <span className={`stat-trend ${trend.type}`}>{trend.value}</span>
    </div>
  </div>
));

StatCard.displayName = 'StatCard';

const ChartContainer = memo(({ title, children, onExport }) => (
  <div className="chart-container">
    <div className="chart-header">
      <h4>{title}</h4>
      <div className="chart-actions">
        <button onClick={onExport}>
          <FaDownload /> Export
        </button>
      </div>
    </div>
    <Suspense fallback={<div className="chart-loading">Loading chart...</div>}>
      {children}
    </Suspense>
  </div>
));

ChartContainer.displayName = 'ChartContainer';

const SlotCard = memo(({ slot, onAction }) => (
  <div className={`slot-card ${slot.status.toLowerCase()}`}>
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
      <button className="action-btn view" onClick={() => onAction(slot.id, 'view')}>
        <FaEye /> View
      </button>
      {slot.status === 'Booked' && (
        <button 
          className="action-btn free"
          onClick={() => onAction(slot.id, 'free')}
        >
          Free Slot
        </button>
      )}
      {slot.status === 'Empty' && (
        <button 
          className="action-btn maintenance"
          onClick={() => onAction(slot.id, 'maintenance')}
        >
          Maintenance
        </button>
      )}
    </div>
  </div>
));

SlotCard.displayName = 'SlotCard';

// Error Boundary Component
class AdminErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Admin Dashboard Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Something went wrong in the Admin Dashboard</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={() => this.setState({ hasError: false, error: null })}>
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Lazy loaded components for code splitting
const AnalyticsSection = lazy(() => 
  Promise.resolve({
    default: memo(({ usageData, hourlyRevenueData, onExport }) => (
      <div className="analytics-section">
        <div className="analytics-grid">
          <ChartContainer title="Revenue Trend" onExport={() => onExport('revenue')}>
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
          </ChartContainer>

          <ChartContainer title="Hourly Revenue Distribution">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={hourlyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="hour" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Bar dataKey="revenue" fill="#8884d8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </div>
    ))
  })
);

// Main Admin Provider Component
const AdminProvider = ({ children }) => {
  const [state, dispatch] = useReducer(adminReducer, {
    activeSection: 'dashboard',
    searchTerm: '',
    filterStatus: 'all',
    isLoading: false,
    lastUpdated: new Date()
  });

  const value = useMemo(() => ({
    ...state,
    dispatch
  }), [state]);

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};

// Main Admin Component
const Admin = () => {
  const navigate = useNavigate();
  const { lastUpdated, forceUpdate } = useRealTimeUpdates();
  
  // Using useReducer for complex state management
  const [state, dispatch] = useReducer(adminReducer, {
    activeSection: 'dashboard',
    searchTerm: '',
    filterStatus: 'all',
    isLoading: false,
    lastUpdated: new Date()
  });

  // Enhanced data with localStorage persistence using custom hook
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

  // Custom hook for analytics data
  const { data: usageData, loading: analyticsLoading } = useDataFetch('analytics', []);
  const { data: hourlyRevenueData } = useDataFetch('hourlyData', []);

  // Memoized computed values with React.useMemo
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

  // Memoized filtered data with React.useMemo
  const filteredDrivers = useMemo(() => {
    return drivers.filter(driver => {
      const matchesSearch = driver.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
                          driver.email.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
                          driver.vehicleNumber.toLowerCase().includes(state.searchTerm.toLowerCase());
      const matchesFilter = state.filterStatus === 'all' || driver.status === state.filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [drivers, state.searchTerm, state.filterStatus]);

  const filteredSlots = useMemo(() => {
    return slots.filter(slot => {
      const matchesSearch = slot.slotNumber.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
                          (slot.bookedBy && slot.bookedBy.toLowerCase().includes(state.searchTerm.toLowerCase()));
      const matchesFilter = state.filterStatus === 'all' || slot.status.toLowerCase() === state.filterStatus.toLowerCase();
      return matchesSearch && matchesFilter;
    });
  }, [slots, state.searchTerm, state.filterStatus]);

  // React.useCallback optimized event handlers
  const handleRefresh = useCallback(() => {
    dispatch({ type: 'SET_LOADING', payload: true });
    setTimeout(() => {
      forceUpdate();
      dispatch({ type: 'SET_LOADING', payload: false });
    }, 1000);
  }, [forceUpdate]);

  const handleSectionChange = useCallback((section) => {
    dispatch({ type: 'SET_ACTIVE_SECTION', payload: section });
    dispatch({ type: 'RESET_FILTERS' });
  }, []);

  const handleSearch = useCallback((searchTerm) => {
    dispatch({ type: 'SET_SEARCH_TERM', payload: searchTerm });
  }, []);

  const handleFilterChange = useCallback((filterStatus) => {
    dispatch({ type: 'SET_FILTER_STATUS', payload: filterStatus });
  }, []);

  const exportToCSV = useCallback((data, filename) => {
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
  }, []);

  const downloadReport = useCallback((type) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    setTimeout(() => {
      const timestamp = new Date().toISOString().split('T')[0];
      
      if (type === 'drivers') {
        exportToCSV(drivers, `drivers-report-${timestamp}.csv`);
      } else if (type === 'slots') {
        exportToCSV(slots, `slots-report-${timestamp}.csv`);
      } else {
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
      dispatch({ type: 'SET_LOADING', payload: false });
    }, 500);
  }, [drivers, slots, stats, lastUpdated, exportToCSV]);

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
          ? { ...slot, status: action === 'free' ? 'Empty' : action === 'maintenance' ? 'Maintenance' : slot.status }
          : slot
      )
    );
  }, [setSlots]);

  // React effect for cleanup
  useEffect(() => {
    return () => {
      // Cleanup function
      console.log('Admin component unmounted');
    };
  }, []);

  return (
    <AdminErrorBoundary>
      <AdminProvider>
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
                {[
                  { key: 'dashboard', icon: FaTachometerAlt, label: 'Dashboard' },
                  { key: 'slots', icon: FaParking, label: 'Parking Slots', badge: stats.bookedSlots },
                  { key: 'drivers', icon: FaUsers, label: 'Drivers', badge: stats.activeDrivers },
                  { key: 'analytics', icon: FaChartLine, label: 'Analytics' }
                ].map(({ key, icon: Icon, label, badge }) => (
                  <li 
                    key={key}
                    className={state.activeSection === key ? 'active' : ''}
                    onClick={() => handleSectionChange(key)}
                  >
                    <Icon /> {label}
                    {badge && <span className="badge">{badge}</span>}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="sidebar-actions">
              <button onClick={handleRefresh} className="refresh-btn" disabled={state.isLoading}>
                <FaRefresh className={state.isLoading ? 'spinning' : ''} /> Refresh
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
            <div className="dashboard-header">
              <h1>
                {state.activeSection === 'dashboard' && 'Dashboard Overview'}
                {state.activeSection === 'slots' && 'Parking Slots Management'}
                {state.activeSection === 'drivers' && 'Drivers Management'}
                {state.activeSection === 'analytics' && 'Analytics & Reports'}
              </h1>
              
              {(state.activeSection === 'slots' || state.activeSection === 'drivers') && (
                <div className="header-controls">
                  <div className="search-box">
                    <FaSearch />
                    <input
                      type="text"
                      placeholder={`Search ${state.activeSection}...`}
                      value={state.searchTerm}
                      onChange={(e) => handleSearch(e.target.value)}
                    />
                  </div>
                  
                  <div className="filter-box">
                    <FaFilter />
                    <select value={state.filterStatus} onChange={(e) => handleFilterChange(e.target.value)}>
                      <option value="all">All Status</option>
                      {state.activeSection === 'drivers' && (
                        <>
                          <option value="active">Active</option>
                          <option value="completed">Completed</option>
                        </>
                      )}
                      {state.activeSection === 'slots' && (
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
            {state.activeSection === 'dashboard' && (
              <>
                <div className="stats-grid">
                  <StatCard
                    icon={FaDollarSign}
                    title="Total Revenue"
                    value={`$${stats.totalRevenue}`}
                    trend={{ type: 'positive', value: '+12.5%' }}
                    type="revenue"
                  />
                  <StatCard
                    icon={FaUsers}
                    title="Active Drivers"
                    value={`${stats.activeDrivers}/${stats.totalDrivers}`}
                    trend={{ type: 'positive', value: '+5.2%' }}
                    type="drivers"
                  />
                  <StatCard
                    icon={FaParking}
                    title="Occupancy Rate"
                    value={`${stats.occupancyRate}%`}
                    trend={{ type: 'neutral', value: '-2.1%' }}
                    type="slots"
                  />
                  <StatCard
                    icon={FaCar}
                    title="Booked Slots"
                    value={`${stats.bookedSlots}/${stats.totalSlots}`}
                    trend={{ type: 'positive', value: '+8.3%' }}
                    type="bookings"
                  />
                </div>

                <div className="charts-section">
                  <ChartContainer title="Weekly Usage Trend" onExport={() => downloadReport('usage')}>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={usageData || []}>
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
                  </ChartContainer>

                  <ChartContainer title="Slot Status Distribution">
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
                  </ChartContainer>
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
            {state.activeSection === 'slots' && (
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
                    <SlotCard
                      key={slot.id}
                      slot={slot}
                      onAction={handleSlotAction}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Drivers Management */}
            {state.activeSection === 'drivers' && (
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

            {/* Analytics Section with Lazy Loading */}
            {state.activeSection === 'analytics' && (
              <Suspense fallback={<div className="loading-analytics">Loading Analytics...</div>}>
                <AnalyticsSection
                  usageData={usageData || []}
                  hourlyRevenueData={hourlyRevenueData || []}
                  onExport={downloadReport}
                />
              </Suspense>
            )}
          </div>
        </div>
      </AdminProvider>
    </AdminErrorBoundary>
  );
};

export default memo(Admin);
