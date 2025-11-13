import React, { useState, useEffect } from 'react'
import './App.css'
import CustomerList from './components/CustomerList'
import CustomerForm from './components/CustomerForm'
import Dashboard from './components/Dashboard'
import { getCustomers, createCustomer, updateCustomer, deleteCustomer } from './api/customerApi'

function App() {
  const [customers, setCustomers] = useState([])
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadCustomers()
  }, [])

  const loadCustomers = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getCustomers()
      setCustomers(data)
    } catch (err) {
      setError('Failed to load customers. Using demo data.')
      setCustomers([
        { id: 1, name: 'John Doe', email: 'john@example.com', phone: '555-0101', company: 'Tech Corp', status: 'Active' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '555-0102', company: 'Design Co', status: 'Active' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', phone: '555-0103', company: 'Marketing Inc', status: 'Inactive' }
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleCreateCustomer = async (customer) => {
    try {
      const newCustomer = await createCustomer(customer)
      setCustomers([...customers, newCustomer])
      setShowForm(false)
    } catch (err) {
      const newCustomer = { ...customer, id: Date.now() }
      setCustomers([...customers, newCustomer])
      setShowForm(false)
    }
  }

  const handleUpdateCustomer = async (customer) => {
    try {
      const updatedCustomer = await updateCustomer(customer.id, customer)
      setCustomers(customers.map(c => c.id === customer.id ? updatedCustomer : c))
      setSelectedCustomer(null)
      setShowForm(false)
    } catch (err) {
      setCustomers(customers.map(c => c.id === customer.id ? customer : c))
      setSelectedCustomer(null)
      setShowForm(false)
    }
  }

  const handleDeleteCustomer = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await deleteCustomer(id)
        setCustomers(customers.filter(c => c.id !== id))
      } catch (err) {
        setCustomers(customers.filter(c => c.id !== id))
      }
    }
  }

  const handleEditCustomer = (customer) => {
    setSelectedCustomer(customer)
    setShowForm(true)
    setActiveTab('customers')
  }

  const handleNewCustomer = () => {
    setSelectedCustomer(null)
    setShowForm(true)
    setActiveTab('customers')
  }

  const handleCancelForm = () => {
    setSelectedCustomer(null)
    setShowForm(false)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>CRM System</h1>
        <nav className="nav">
          <button
            className={activeTab === 'dashboard' ? 'active' : ''}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button
            className={activeTab === 'customers' ? 'active' : ''}
            onClick={() => setActiveTab('customers')}
          >
            Customers
          </button>
        </nav>
      </header>

      <main className="main">
        {error && <div className="error-banner">{error}</div>}

        {activeTab === 'dashboard' && (
          <Dashboard customers={customers} />
        )}

        {activeTab === 'customers' && (
          <div className="customers-section">
            <div className="section-header">
              <h2>Customer Management</h2>
              <button className="btn-primary" onClick={handleNewCustomer}>
                + Add Customer
              </button>
            </div>

            {showForm ? (
              <CustomerForm
                customer={selectedCustomer}
                onSubmit={selectedCustomer ? handleUpdateCustomer : handleCreateCustomer}
                onCancel={handleCancelForm}
              />
            ) : (
              <CustomerList
                customers={customers}
                onEdit={handleEditCustomer}
                onDelete={handleDeleteCustomer}
                loading={loading}
              />
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
