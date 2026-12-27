import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { loadStore, saveStore } from './store.js';
import { requireAuth, signToken } from './middleware/auth.js';

const app = express();
const PORT = Number(process.env.PORT) || 4000;
const DELIVERY_FEE = 100;
const FREE_DELIVERY_THRESHOLD = 5000;

// Initialize data store on boot
loadStore();

function normalizeOrigin(value) {
  return String(value || '').trim().replace(/\/+$/, '').toLowerCase();
}

const allowedOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map(normalizeOrigin)
  .filter(Boolean);

const corsOptions = {
  origin(origin, callback) {
    // Allow non-browser clients (curl, health checks, cron jobs)
    if (!origin) return callback(null, true);

    const normalized = normalizeOrigin(origin);
    if (
      allowedOrigins.length === 0 ||
      allowedOrigins.includes('*') ||
      allowedOrigins.includes(normalized) ||
      normalized.startsWith('http://localhost:') ||
      normalized.startsWith('http://127.0.0.1:')
    ) {
      return callback(null, true);
    }

    console.warn(`CORS blocked origin: "${origin}". Configured CLIENT_URL origins:`, allowedOrigins);
    return callback(null, false);
  },
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: false
};

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json({ limit: '1mb' }));

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt
  };
}

function enrichProduct(product) {
  const reviews = Array.isArray(product.reviews) ? product.reviews : [];
  const ratingCount = reviews.length;
  const rating = ratingCount > 0
    ? Number((reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / ratingCount).toFixed(1))
    : 4.5;
  return {
    ...product,
    rating,
    ratingCount
  };
}

function calculateTotals(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  return { subtotal, deliveryFee, totalAmount: subtotal + deliveryFee };
}

// Ultra-lightweight keep-alive endpoints for external cron jobs (e.g. cron-job.org, UptimeRobot)
function handlePing(_req, res) {
  res.set('Cache-Control', 'no-store');
  res.status(200).type('text/plain').send('pong');
}
app.get('/ping', handlePing);
app.head('/ping', (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.sendStatus(200);
});
app.get('/api/ping', handlePing);

// Health check
app.get('/api/health', (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({
    status: 'ok',
    service: 'techbox-backend',
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// -------------------- Products --------------------
app.get('/api/products', (req, res) => {
  const store = loadStore();
  let list = store.products.map(enrichProduct);

  const { search, category, subCategory, sort, bestSeller } = req.query;

  if (search) {
    const q = String(search).toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  if (category) {
    const cats = String(category).split(',').map((c) => c.trim().toLowerCase()).filter(Boolean);
    if (cats.length > 0) {
      list = list.filter((p) => cats.includes(p.category.toLowerCase()));
    }
  }

  if (subCategory) {
    const subs = String(subCategory).split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
    if (subs.length > 0) {
      list = list.filter((p) => subs.includes(p.subCategory.toLowerCase()));
    }
  }

  if (bestSeller === 'true') {
    list = list.filter((p) => p.bestSeller);
  }

  if (sort === 'low-high') {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === 'high-low') {
    list.sort((a, b) => b.price - a.price);
  }

  res.json({ products: list, count: list.length });
});

app.get('/api/products/:id', (req, res) => {
  const store = loadStore();
  const product = store.products.find((p) => p._id === req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found.' });
  }
  res.json({ product: enrichProduct(product) });
});

app.post('/api/products/:id/reviews', requireAuth, (req, res) => {
  const store = loadStore();
  const product = store.products.find((p) => p._id === req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  const rating = Number(req.body?.rating);
  const comment = String(req.body?.comment || '').trim();

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Rating must be an integer between 1 and 5.' });
  }
  if (comment.length < 4 || comment.length > 600) {
    return res.status(400).json({ message: 'Review comment must be between 4 and 600 characters.' });
  }

  const review = {
    id: `rev-${crypto.randomBytes(4).toString('hex')}`,
    userName: req.user.name,
    rating,
    comment,
    createdAt: new Date().toISOString()
  };

  if (!Array.isArray(product.reviews)) {
    product.reviews = [];
  }
  product.reviews.unshift(review);
  saveStore();

  res.status(201).json({ review, product: enrichProduct(product) });
});

// -------------------- Auth --------------------
app.post('/api/auth/register', async (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (name.length < 2) {
    return res.status(400).json({ message: 'Name must be at least 2 characters.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters.' });
  }

  const store = loadStore();
  if (store.users.some((u) => u.email === email)) {
    return res.status(409).json({ message: 'An account with this email already exists.' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = {
    id: `user-${crypto.randomUUID()}`,
    name,
    email,
    passwordHash,
    cart: {},
    createdAt: new Date().toISOString()
  };

  store.users.push(user);
  saveStore();

  const token = signToken(user);
  res.status(201).json({ token, user: sanitizeUser(user), cart: user.cart });
});

app.post('/api/auth/login', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const store = loadStore();
  const user = store.users.find((u) => u.email === email);
  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  const token = signToken(user);
  res.json({ token, user: sanitizeUser(user), cart: user.cart || {} });
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: sanitizeUser(req.user), cart: req.user.cart || {} });
});

// -------------------- Cart --------------------
app.get('/api/cart', requireAuth, (req, res) => {
  res.json({ cart: req.user.cart || {} });
});

app.post('/api/cart/add', requireAuth, (req, res) => {
  const itemId = String(req.body?.itemId || '').trim();
  const store = loadStore();
  const product = store.products.find((p) => p._id === itemId);

  if (!product) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  if (!req.user.cart || typeof req.user.cart !== 'object') {
    req.user.cart = {};
  }

  const nextQty = (req.user.cart[itemId] || 0) + 1;
  if (nextQty > product.stock) {
    return res.status(400).json({ message: `Only ${product.stock} unit(s) available in stock.` });
  }

  req.user.cart[itemId] = nextQty;
  saveStore();
  res.json({ cart: req.user.cart });
});

app.put('/api/cart/update', requireAuth, (req, res) => {
  const itemId = String(req.body?.itemId || '').trim();
  const quantity = Number(req.body?.quantity);

  if (!Number.isInteger(quantity) || quantity < 0) {
    return res.status(400).json({ message: 'Quantity must be a non-negative integer.' });
  }

  const store = loadStore();
  const product = store.products.find((p) => p._id === itemId);
  if (!product && quantity > 0) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  if (!req.user.cart || typeof req.user.cart !== 'object') {
    req.user.cart = {};
  }

  if (quantity === 0) {
    delete req.user.cart[itemId];
  } else {
    if (quantity > product.stock) {
      return res.status(400).json({ message: `Only ${product.stock} unit(s) available in stock.` });
    }
    req.user.cart[itemId] = quantity;
  }

  saveStore();
  res.json({ cart: req.user.cart });
});

app.post('/api/cart/sync', requireAuth, (req, res) => {
  const incoming = req.body?.cart;
  if (!incoming || typeof incoming !== 'object') {
    return res.json({ cart: req.user.cart || {} });
  }

  const store = loadStore();
  if (!req.user.cart || typeof req.user.cart !== 'object') {
    req.user.cart = {};
  }

  for (const [itemId, qty] of Object.entries(incoming)) {
    const numQty = Number(qty);
    const product = store.products.find((p) => p._id === itemId);
    if (product && Number.isInteger(numQty) && numQty > 0) {
      const merged = Math.min(product.stock, Math.max(req.user.cart[itemId] || 0, numQty));
      req.user.cart[itemId] = merged;
    }
  }

  saveStore();
  res.json({ cart: req.user.cart });
});

// -------------------- Orders --------------------
app.post('/api/orders', requireAuth, (req, res) => {
  const store = loadStore();
  const address = req.body?.address || {};
  const paymentMethod = String(req.body?.paymentMethod || 'cod').toLowerCase();
  const requestedItems = req.body?.items;

  if (!['cod', 'razorpay', 'stripe'].includes(paymentMethod)) {
    return res.status(400).json({ message: 'Invalid payment method selected.' });
  }

  const requiredFields = ['firstName', 'lastName', 'email', 'street', 'city', 'state', 'zipCode', 'country', 'phone'];
  for (const field of requiredFields) {
    if (!String(address[field] || '').trim()) {
      return res.status(400).json({ message: `Missing delivery field: ${field}` });
    }
  }

  // Derive items from server cart (or validated items fallback)
  let sourcePairs = [];
  if (Array.isArray(requestedItems) && requestedItems.length > 0) {
    sourcePairs = requestedItems.map((i) => [String(i.productId || i._id), Number(i.quantity)]);
  } else {
    sourcePairs = Object.entries(req.user.cart || {});
  }

  const orderItems = [];
  for (const [productId, rawQty] of sourcePairs) {
    const quantity = Number(rawQty);
    if (!Number.isInteger(quantity) || quantity <= 0) continue;

    const product = store.products.find((p) => p._id === productId);
    if (!product) {
      return res.status(400).json({ message: `Product "${productId}" is no longer available.` });
    }
    if (quantity > product.stock) {
      return res.status(400).json({ message: `Insufficient stock for ${product.name}. Only ${product.stock} left.` });
    }

    orderItems.push({
      productId: product._id,
      name: product.name,
      price: product.price, // Server-authoritative price
      quantity,
      imageKeys: product.imageKeys.slice(0, 1)
    });
  }

  if (orderItems.length === 0) {
    return res.status(400).json({ message: 'Your cart is empty.' });
  }

  // Decrement inventory
  for (const item of orderItems) {
    const product = store.products.find((p) => p._id === item.productId);
    if (product) {
      product.stock = Math.max(0, product.stock - item.quantity);
    }
  }

  const { subtotal, deliveryFee, totalAmount } = calculateTotals(orderItems);
  const orderId = `TBX-${Math.floor(10000 + Math.random() * 90000)}`;

  const order = {
    id: orderId,
    userId: req.user.id,
    items: orderItems,
    subtotal,
    deliveryFee,
    totalAmount,
    paymentMethod,
    paymentStatus: paymentMethod === 'cod' ? 'Pending on Delivery' : 'Paid (Demo Checkout)',
    status: paymentMethod === 'cod' ? 'Order Placed' : 'Processing',
    address: {
      firstName: String(address.firstName).trim(),
      lastName: String(address.lastName).trim(),
      email: String(address.email).trim(),
      street: String(address.street).trim(),
      city: String(address.city).trim(),
      state: String(address.state).trim(),
      zipCode: String(address.zipCode).trim(),
      country: String(address.country).trim(),
      phone: String(address.phone).trim()
    },
    createdAt: new Date().toISOString()
  };

  store.orders.unshift(order);
  req.user.cart = {};
  saveStore();

  res.status(201).json({ order });
});

app.get('/api/orders', requireAuth, (req, res) => {
  const store = loadStore();
  const userOrders = store.orders
    .filter((o) => o.userId === req.user.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ orders: userOrders });
});

app.get('/api/orders/:id', requireAuth, (req, res) => {
  const store = loadStore();
  const order = store.orders.find((o) => o.id === req.params.id && o.userId === req.user.id);
  if (!order) {
    return res.status(404).json({ message: 'Order not found.' });
  }
  res.json({ order });
});

// -------------------- Newsletter & Contact --------------------
app.post('/api/newsletter', (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }

  const store = loadStore();
  if (store.newsletter.some((entry) => entry.email === email)) {
    return res.json({ message: 'You are already subscribed to TechBox updates!', alreadySubscribed: true });
  }

  store.newsletter.push({ email, subscribedAt: new Date().toISOString() });
  saveStore();
  res.status(201).json({ message: 'Subscribed! Check your inbox for your 20% welcome coupon.' });
});

app.post('/api/contact', (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const message = String(req.body?.message || '').trim();

  if (name.length < 2) {
    return res.status(400).json({ message: 'Please enter your name.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }
  if (message.length < 10) {
    return res.status(400).json({ message: 'Please enter a message (at least 10 characters).' });
  }

  const store = loadStore();
  const inquiry = {
    id: `msg-${crypto.randomBytes(4).toString('hex')}`,
    name,
    email,
    message,
    createdAt: new Date().toISOString()
  };
  store.contacts.unshift(inquiry);
  saveStore();

  res.status(201).json({ message: 'Thanks for reaching out! Our team will respond within 24 hours.', inquiryId: inquiry.id });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.path}` });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error('Server error:', err);
  res.status(500).json({ message: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`TechBox backend listening on http://localhost:${PORT}`);
});
