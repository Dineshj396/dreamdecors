import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBox, FaShoppingBag, FaCalendar, FaUsers, FaDollarSign } from 'react-icons/fa';
import api from '../../utils/api';
import Loading from '../../components/Loading';
import '../../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    totalRevenue: 0
  });
  const [products, setProducts] = useState([]);
  const [events, setEvents] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, productsRes, eventsRes, usersRes] = await Promise.all([
        api.get('/orders/stats'),
        api.get('/products'),
        api.get('/events'),
        api.get('/auth/users')
      ]);

      setStats(statsRes.data.data);
      setProducts(productsRes.data.data);
      setEvents(eventsRes.data.data);
      setUsers(usersRes.data.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="admin-dashboard">
      <div className="container">
        <h1>Admin Dashboard</h1>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <FaBox />
            </div>
            <div className="stat-details">
              <h3>{stats.totalOrders}</h3>
              <p>Total Orders</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon pending">
              <FaBox />
            </div>
            <div className="stat-details">
              <h3>{stats.pendingOrders}</h3>
              <p>Pending Orders</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon success">
              <FaBox />
            </div>
            <div className="stat-details">
              <h3>{stats.deliveredOrders}</h3>
              <p>Delivered Orders</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon revenue">
              <FaDollarSign />
            </div>
            <div className="stat-details">
              <h3>₹{stats.totalRevenue.toFixed(2)}</h3>
              <p>Total Revenue</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon products">
              <FaShoppingBag />
            </div>
            <div className="stat-details">
              <h3>{products.length}</h3>
              <p>Total Products</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon events">
              <FaCalendar />
            </div>
            <div className="stat-details">
              <h3>{events.length}</h3>
              <p>Total Events</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon users">
              <FaUsers />
            </div>
            <div className="stat-details">
              <h3>{users.length}</h3>
              <p>Registered Users</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <Link to="/admin/products" className="action-card">
              <FaShoppingBag />
              <h3>Manage Products</h3>
              <p>Add, edit, or delete products</p>
            </Link>

            <Link to="/admin/events" className="action-card">
              <FaCalendar />
              <h3>Manage Events</h3>
              <p>Add, edit, or delete events</p>
            </Link>

            <Link to="/admin/orders" className="action-card">
              <FaBox />
              <h3>Manage Orders</h3>
              <p>View and update order status</p>
            </Link>

            <Link to="/admin/users" className="action-card">
              <FaUsers />
              <h3>View Users</h3>
              <p>See all registered users</p>
            </Link>
          </div>
        </div>

        {/* Recent Products */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Products</h2>
            <Link to="/admin/products">View All</Link>
          </div>
          <div className="items-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 5).map(product => (
                  <tr key={product._id}>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>₹{product.price.toFixed(2)}</td>
                    <td>{product.stock}</td>
                    <td>
                      <span className={`badge ${product.isActive ? 'active' : 'inactive'}`}>
                        {product.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Events */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Events</h2>
            <Link to="/admin/events">View All</Link>
          </div>
          <div className="items-table">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Price</th>
                  <th>Available Tickets</th>
                </tr>
              </thead>
              <tbody>
                {events.slice(0, 5).map(event => (
                  <tr key={event._id}>
                    <td>{event.title}</td>
                    <td>{event.category}</td>
                    <td>{new Date(event.date).toLocaleDateString()}</td>
                    <td>₹{event.price.toFixed(2)}</td>
                    <td>{event.availableTickets}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
