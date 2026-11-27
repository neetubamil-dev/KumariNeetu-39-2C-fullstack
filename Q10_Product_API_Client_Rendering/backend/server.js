const express = require('express');
const path = require('path');
const app = express();
app.use(express.static(path.join(__dirname, '..', 'frontend')));
const products = [
  { id: 1, name: 'Laptop', price: 55000, description: 'Powerful work laptop' },
  { id: 2, name: 'Earbuds', price: 1999, description: 'Wireless earbuds' },
  { id: 3, name: 'Keyboard', price: 2499, description: 'Mechanical keyboard' }
];
app.get('/api/products', (req, res) => res.json(products));
app.listen(3000, () => console.log('Server running at http://localhost:3000'));