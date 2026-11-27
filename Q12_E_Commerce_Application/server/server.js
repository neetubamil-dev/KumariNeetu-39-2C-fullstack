const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const path = require('path');
const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({ secret: 'lab-secret', resave: false, saveUninitialized: true }));
const productSchema = new mongoose.Schema({ name: String, price: Number, description: String });
const orderSchema = new mongoose.Schema({ items: Array, total: Number, customer: String }, { timestamps: true });
const Product = mongoose.model('Product', productSchema);
const Order = mongoose.model('Order', orderSchema);
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecommerce').then(() => console.log('MongoDB connected')).catch(error => console.error(error.message));
app.use((req, res, next) => { req.session.cart ||= []; next(); });
app.get('/', async (req, res) => res.render('shop', { products: await Product.find(), cartCount: req.session.cart.length }));
app.post('/cart/add/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) req.session.cart.push({ id: product.id, name: product.name, price: product.price });
  res.redirect('/cart');
});
app.get('/cart', (req, res) => res.render('cart', { cart: req.session.cart, total: req.session.cart.reduce((sum, item) => sum + item.price, 0) }));
app.post('/cart/remove/:id', (req, res) => { req.session.cart = req.session.cart.filter(item => item.id !== req.params.id); res.redirect('/cart'); });
app.post('/checkout', (req, res) => res.render('checkout', { cart: req.session.cart, total: req.session.cart.reduce((sum, item) => sum + item.price, 0) }));
app.post('/payment', async (req, res) => {
  const total = req.session.cart.reduce((sum, item) => sum + item.price, 0);
  await Order.create({ items: req.session.cart, total, customer: req.body.name });
  req.session.cart = [];
  res.render('success', { name: req.body.name, total });
});
app.get('/orders', async (req, res) => res.render('orders', { orders: await Order.find().sort({ createdAt: -1 }) }));
function requireMaster(req, res, next) { if (req.session.master) return next(); res.render('master-login', { error: req.query.error ? 'Invalid password' : null }); }
app.post('/master/login', (req, res) => {
  if (req.body.password === 'admin123') { req.session.master = true; return res.redirect('/master'); }
  res.redirect('/master?error=1');
});
app.get('/master', requireMaster, async (req, res) => res.render('master', { products: await Product.find() }));
app.post('/master/add', requireMaster, async (req, res) => { await Product.create({ name: req.body.name, price: Number(req.body.price), description: req.body.description }); res.redirect('/master'); });
app.post('/master/delete/:id', requireMaster, async (req, res) => { await Product.findByIdAndDelete(req.params.id); res.redirect('/master'); });
app.listen(3000, () => console.log('E-commerce server running at http://localhost:3000'));