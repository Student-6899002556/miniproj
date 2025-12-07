const express = require('express');
const path = require('path');
const session = require('express-session');
const mongoose = require('mongoose');

const User = require('./models/user');
const Patient = require('./models/patient'); 
const Doctor = require('./models/doctor');

const app = express();
const port = 3000;

const Appointment = require('./models/appointment');
// Session setup
app.use(session({
  secret: 'citycare_secret_key',
  resave: false,
  saveUninitialized: true,
}));

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/citycare', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set('view engine', 'ejs');

// Make session user available in all views
app.use((req, res, next) => {
  res.locals.user = req.session.user;
  next();
});

// No-cache middleware
function noCache(req, res, next) {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  next();
}

// Auth check
function ensureAuth(req, res, next) {
  if (req.session && req.session.user) return next();
  return res.redirect('/login');
}

// ---------------- ROUTES ----------------

// Home
app.get('/', (req, res) => {
  res.render('index');
});

// Signup/Login
app.get('/signup', noCache, (req, res) => res.render('signup', { error: null }));
app.get('/login', noCache, (req, res) => res.render('login', { error: null }));

app.post('/user/signup', async (req, res) => {
  try {
    const { name, age, gender, address, phone, email, password } = req.body;
    if (!name || !email || !password) return res.render('signup', { error: 'Fill name, email & password' });

    const existing = await User.findOne({ email });
    if (existing) return res.render('signup', { error: 'Email already registered' });

    const newUser = new User({ name, age, gender, address, phone, email, password });
    await newUser.save();
    req.session.user = { id: newUser._id, name: newUser.name, email: newUser.email };
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.render('signup', { error: 'Server error' });
  }
});

app.post('/user/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || user.password !== password) return res.render('login', { error: 'Invalid credentials' });

    req.session.user = { id: user._id, name: user.name, email: user.email };
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.render('login', { error: 'Server error' });
  }
});

app.get('/logout', (req, res) => {
  req.session.destroy(err => {
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});

// Patient form page
app.get('/symptoms', ensureAuth, (req, res) => res.render('patient-form'));

// Submit patient info
app.post("/patientinfo", ensureAuth, async (req, res) => {
  try {
    const { name, age, gender, address, phone } = req.body;
    let { symptoms } = req.body;

    // Convert comma-separated string to array
    if (typeof symptoms === "string") {
      symptoms = symptoms.split(",").map(s => s.trim()).filter(s => s);
    } else if (!Array.isArray(symptoms)) {
      symptoms = [];
    }

    const patient = new Patient({
      name, age, gender, address, phone, symptoms,
      createdBy: req.session.user.id
    });

    await patient.save();
    res.redirect('/'); // redirect to home after submission
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});
app.get('/suggest-doctors', ensureAuth, async (req, res) => {
  try {
    const patient = await Patient.findOne({ createdBy: req.session.user.id }).sort({ createdAt: -1 });

    if (!patient) {
      return res.render('appointment', { doctors: [], error: 'No patient information found. Please submit your symptoms first.' });
    }

    const matchedDoctors = await Doctor.find({
      symptomsTreated: { $in: patient.symptoms },
      available: true
    });

    res.render('appointment', {
      doctors: matchedDoctors,
      error: matchedDoctors.length === 0 ? 'No doctors found for your symptoms.' : null
    });

  } catch (err) {
    console.error('Suggest doctor error:', err);
    res.status(500).render('appointment', { doctors: [], error: 'Server error. Please try again later.' });
  }
});

// ---------------- Book appointment ----------------
app.post('/book-appointment', ensureAuth, async (req, res) => {
  try {
    const { doctorId } = req.body;

    const patient = await Patient.findOne({ createdBy: req.session.user.id }).sort({ createdAt: -1 });
    if (!patient) return res.status(400).json({ error: 'No patient information found. Submit symptoms first.' });

    const newAppointment = new Appointment({
      patientId: patient._id,
      doctorId,
      bookedBy: req.session.user.id
    });

    await newAppointment.save();

    // After saving → Go to appointment list
    return res.redirect('/appointments');

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


app.get('/appointments', ensureAuth, async (req, res) => {
  try {
    const appointments = await Appointment.find({ bookedBy: req.session.user.id })
      .populate('doctorId', 'name specialization phone')
      .populate('patientId', 'name age gender');

    res.render('viewsappointment', { appointments }); // no .ejs extension
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Server start
app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
