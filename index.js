require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// Routes
app.get('/', (req, res) => {
  res.render('index', { weather: null, error: null });
});

app.post('/', async (req, res) => {
  const city = req.body.city;
  const apiKey = process.env.WEATHER_API_KEY;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await axios.get(url);
    const weather = {
      city: response.data.name,
      temp: response.data.main.temp,
      desc: response.data.weather[0].description,
      icon: response.data.weather[0].icon
    };
    res.render('index', { weather, error: null });
  } catch (err) {
    res.render('index', { weather: null, error: 'City not found. Try again!' });
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running at 3000");
});
