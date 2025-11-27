import React, { useState, useEffect } from 'react';
import { FaBan, FaCheck, FaUsers } from 'react-icons/fa';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import Loading from '../../components/Loading';
import '../../styles/AdminManage.css';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/auth/users');
      setUsers(response.data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error fetching users');
    } finally {
      setLoading(false);
    }
  };

  const toggleUserStatus = async (userId, isActive) => {
    try {
      await api.put(`/auth/users/${userId}/status`, { isActive });
      toast.success('User status updated successfully');
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error updating user status');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="admin-manage">
      <div className="admin-header">
        <h1>Manage Users</h1>
        <div className="btn-group">
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            <FaUsers /> Refresh List
          </button>
        </div>
      </div>

      <div className="table-responsive">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Join Date</th>
              <th>Orders</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone || 'N/A'}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>{user.orderCount || 0}</td>
                <td>
                  <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <button
                    className={`btn-icon ${user.isActive ? 'btn-danger' : 'btn-success'}`}
                    onClick={() => toggleUserStatus(user._id, !user.isActive)}
                    title={user.isActive ? 'Deactivate User' : 'Activate User'}
                  >
                    {user.isActive ? <FaBan /> : <FaCheck />}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;