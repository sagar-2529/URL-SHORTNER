console.log("Server file started");
const express = require('express');
const connectDB = require('./config/db');
const urlRoutes = require('./routes/urlRoutes');

const app = express();

app.use(express.json());

connectDB();

app.use('/', urlRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});