const express = require('express');
const app = express();
const port = 3000;

app.listen(port, () => {
  console.log(`Server listening on port : ${port}`);
});

const random = () => {
  return Math.floor(Math.random() * 1000) + 1;
};

// app.use((req, res) => {
//   console.log('req is received!');
//   res.send(null);
// });

app.get('/help', (req, res) => {
  res.send(`This is help from Hrittik Maurya`);
});

app.get('/', (req, res) => {
  res.send('You contacted rooted path!');
});

app.get('/hrittik', (req, res) => {
  res.send({
    name: 'hrittik maurya',
    branch: 'information technology',
    rollNo: '2407370130032',
    date: '30/07/2026',
  });
});

app.get('/:username', (req, res) => {
  console.log(req.params);
  res.send(`This is your instagram id`);
});
