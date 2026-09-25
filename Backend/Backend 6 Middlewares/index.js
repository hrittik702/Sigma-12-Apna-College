const express = require('express');
const port = 5000;
const app = express();
const ExpressError = require('./expressError');

const checkToken = (req, res, next) => {
  let { token } = req.query;
  if (token === 'giveaccess') {
    res.send('Access Granted');
  }
  throw new ExpressError(501, 'Token is not verified, Use a valid token');
};
app.use('/api', checkToken, (req, res) => {
  res.send('data');
});

app.listen(port, () => {
  console.log('Server active');
});

app.get('/', (req, res) => {
  res.send('I am working');
});

app.get('/random', (req, res) => {
  res.send('This is the random page');
});
