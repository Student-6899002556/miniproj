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
app.use((req, res, next) => {
  res.locals.user = req.session.user;
  next();
});
app.get('/', (req, res) => {
    res.render('index.ejs');
});
app.get('/signup', (req, res) => {
    res.render('signup.ejs');
});
app.post('/user/signup', async (req, res) => {
  try {
    const { name, age, gender, address, phone, email, password } = req.body;

    const newUser = new User({ name, age, gender, address, phone, email, password });
    await newUser.save();

    req.session.user = newUser; // save user info in session
    res.redirect('/'); // redirect to main page

  } catch (error) {
    console.error(error);
    res.status(500).send('Internal Server Error');
  }
});
app.get("/patient-form/", (req, res) => {
    res.render("patient-form.ejs");
});
    app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

