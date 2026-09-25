const express = require('express');
const app = express();
const port = 8080;
const path = require('path');
const
 { resourceUsage } = require('process');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '/views'));
app.set('public', path.join(__dirname, '/public'));

app.listen(port, () => {
  console.log('server is listening');
});

app.get('/', (req, res) => {
  res.render('home.ejs');
});

app.get('/home', (req, res) => {
  console.log('Server is Active!');
  res.send(path.join(__dirname));
});

app.get('/rollDice', (req, res) => {
  const diceVal = Math.floor(Math.random() * 6) + 1;
  res.render('rollDice.ejs', { diceVal });
});

app.get('/ig/:username', (req, res) => {
  let { username } = req.params;
  const instagramData = require('./data.json');
  let data = instagramData[username];
  app.use(express.static(path.join(__dirname, 'public')));
  if (data) {
    res.render('instagram.ejs', { data });
  } else {
    res.render('noInstagramID.ejs', { username });
  }
});
