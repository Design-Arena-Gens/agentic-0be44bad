import React from 'react'
import './Dashboard.css'

function Dashboard({ customers }) {
  const activeCustomers = customers.filter(c => c.status === 'Active').length
  const inactiveCustomers = customers.filter(c => c.status === 'Inactive').length
  const totalCustomers = customers.length

  const recentCustomers = customers.slice(-5).reverse()

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Dashboard Overview</h2>

      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total Customers</h3>
            <p className="stat-number">{totalCustomers}</p>
          </div>
        </div>

        <div className="stat-card active">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Active Customers</h3>
            <p className="stat-number">{activeCustomers}</p>
          </div>
        </div>

        <div className="stat-card inactive">
          <div className="stat-icon">⏸️</div>
          <div className="stat-content">
            <h3>Inactive Customers</h3>
            <p className="stat-number">{inactiveCustomers}</p>
          </div>
        </div>
      </div>

      <div className="recent-customers">
        <h3>Recent Customers</h3>
        {recentCustomers.length > 0 ? (
          <div className="recent-list">
            {recentCustomers.map(customer => (
              <div key={customer.id} className="recent-item">
                <div className="recent-avatar">{customer.name.charAt(0)}</div>
                <div className="recent-info">
                  <h4>{customer.name}</h4>
                  <p>{customer.company}</p>
                </div>
                <div className={`recent-status ${customer.status.toLowerCase()}`}>
                  {customer.status}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-data">No customers yet</p>
        )}
      </div>
    </div>
  )
}

export default Dashboard
