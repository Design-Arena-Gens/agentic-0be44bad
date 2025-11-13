// Serverless API for Vercel deployment
// This provides a mock API since we can't run Spring Boot on Vercel

const customers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '555-0101', company: 'Tech Corp', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '555-0102', company: 'Design Co', status: 'Active' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', phone: '555-0103', company: 'Marketing Inc', status: 'Inactive' }
];

let nextId = 4;

module.exports = (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const url = req.url.replace('/api/customers', '');
  const method = req.method;

  // GET all customers
  if (method === 'GET' && url === '') {
    return res.status(200).json(customers);
  }

  // GET customer by ID
  if (method === 'GET' && url.match(/^\/\d+$/)) {
    const id = parseInt(url.substring(1));
    const customer = customers.find(c => c.id === id);
    if (customer) {
      return res.status(200).json(customer);
    }
    return res.status(404).json({ message: 'Customer not found' });
  }

  // POST create customer
  if (method === 'POST' && url === '') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      const newCustomer = JSON.parse(body);
      newCustomer.id = nextId++;
      customers.push(newCustomer);
      return res.status(201).json(newCustomer);
    });
    return;
  }

  // PUT update customer
  if (method === 'PUT' && url.match(/^\/\d+$/)) {
    const id = parseInt(url.substring(1));
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      const updatedData = JSON.parse(body);
      const index = customers.findIndex(c => c.id === id);
      if (index !== -1) {
        customers[index] = { ...customers[index], ...updatedData, id };
        return res.status(200).json(customers[index]);
      }
      return res.status(404).json({ message: 'Customer not found' });
    });
    return;
  }

  // DELETE customer
  if (method === 'DELETE' && url.match(/^\/\d+$/)) {
    const id = parseInt(url.substring(1));
    const index = customers.findIndex(c => c.id === id);
    if (index !== -1) {
      customers.splice(index, 1);
      return res.status(200).json({ message: 'Customer deleted' });
    }
    return res.status(404).json({ message: 'Customer not found' });
  }

  return res.status(404).json({ message: 'Not found' });
};
