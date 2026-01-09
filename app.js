const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const studentRoutes = require('./routes/students.routes');

const app = express();

// Middleware
app.use(logger);
app.use(express.json());

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.use('/students', studentRoutes);

// Home
app.get('/', (req, res) => {
  res.send('SMS Project is running');
});

module.exports = app;
