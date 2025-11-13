import React from 'react'
import './CustomerList.css'

function CustomerList({ customers, onEdit, onDelete, loading }) {
  if (loading) {
    return <div className="loading">Loading customers...</div>
  }

  if (customers.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3>No customers yet</h3>
        <p>Get started by adding your first customer</p>
      </div>
    )
  }

  return (
    <div className="customer-list">
      <table className="customer-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(customer => (
            <tr key={customer.id}>
              <td>
                <div className="customer-name">
                  <div className="customer-avatar">
                    {customer.name.charAt(0)}
                  </div>
                  {customer.name}
                </div>
              </td>
              <td>{customer.email}</td>
              <td>{customer.phone}</td>
              <td>{customer.company}</td>
              <td>
                <span className={`status-badge ${customer.status.toLowerCase()}`}>
                  {customer.status}
                </span>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    className="btn-edit"
                    onClick={() => onEdit(customer)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-danger"
                    onClick={() => onDelete(customer.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CustomerList
