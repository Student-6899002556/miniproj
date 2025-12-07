const express = require('express');
const path = require('path');
const app = express();
const port = 3000;
const session = require('express-session');
const mongoose = require('mongoose');
const User = require('./models/user');

app.use(session({
  secret: 'citycare_secret_key',
  resave: false,
  saveUninitialized: true,
  // In production: use a real session store and set cookie.secure when using HTTPS
}));

mongoose.connect('mongodb://127.0.0.1:27017/citycare', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set('view engine', 'ejs');

// Make session user available in all views (minimal object)
app.use((req, res, next) => {
  res.locals.user = req.session.user;
  next();
});

// no-cache middleware for auth pages and error responses
function noCache(req, res, next) {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  next();
}

// Simple auth-check middleware
function ensureAuth(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  return res.redirect('/login');
}

// Home
app.get('/', (req, res) => {
  res.render('index.ejs');
});

// Session status endpoint
app.get('/session', (req, res) => {
  res.json({
    authenticated: !!(req.session && req.session.user),
    user: req.session && req.session.user ? { id: req.session.user.id, name: req.session.user.name } : null
  });
});

// Signup page 
app.get('/signup', noCache, (req, res) => {
  if (req.session && req.session.user) return res.redirect('/');
  res.render('signup.ejs', { error: null });
});

// Login page
app.get('/login', noCache, (req, res) => {
  if (req.session && req.session.user) return res.redirect('/');
  res.render('login.ejs', { error: null });
});

// Login handler
app.post('/user/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.set('Cache-Control', 'no-store');
      return res.render('login.ejs', { error: 'Please provide email and password.' });
    }

    const user = await User.findOne({ email: email });
    if (!user) {
      res.set('Cache-Control', 'no-store');
      return res.render('login.ejs', { error: 'Invalid email or password.' });
    }
    if (user.password !== password) {
      res.set('Cache-Control', 'no-store');
      return res.render('login.ejs', { error: 'Invalid email or password.' });
    }

    // store minimal info in session
    req.session.user = { id: user._id.toString(), name: user.name, email: user.email };

    // prevent caching the intermediate page, then replace history entry on client
    res.set('Cache-Control', 'no-store');
    return res.send(`<script>window.location.replace('/');</script>`);
  } catch (error) {
    console.error(error);
    res.set('Cache-Control', 'no-store');
    res.status(500).render('login.ejs', { error: 'Internal server error.' });
  }
});
app.post("/patientinfo", async (req, res) => {
  
});

// Signup handler
app.post('/user/signup', async (req, res) => {
  try {
    const { name, age, gender, address, phone, email, password } = req.body;
    if (!name || !email || !password) {
      res.set('Cache-Control', 'no-store');
      return res.render('signup.ejs', { error: 'Please fill in name, email and password.' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      res.set('Cache-Control', 'no-store');
      return res.render('signup.ejs', { error: 'Email already registered. Please login.' });
    }

    // Create and save user (plaintext password for now)
    const newUser = new User({ name, age, gender, address, phone, email, password });
    await newUser.save();

    // store minimal info in session
    req.session.user = { id: newUser._id.toString(), name: newUser.name, email: newUser.email };

    res.set('Cache-Control', 'no-store');
    return res.send(`<script>window.location.replace('/');</script>`);
  } catch (error) {
    console.error(error);
    res.set('Cache-Control', 'no-store');
    res.status(500).render('signup.ejs', { error: 'Internal server error.' });
  }
});

// Logout
app.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      console.error('Session destroy error:', err);
    }
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});
app.get("/symptoms", (req, res) => {
  res.render("patient-form");
});



app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});