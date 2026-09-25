import express from 'express';
import ejs from 'ejs';
// ! import task from 'task.js';
const port = 8080;
const app = express();
import { resourceUsage } from 'process';

const task = [
    { id: 1, task: 'Drink water' },
    { id: 2, task: 'Complete Javascript' },
];

// views directory
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '/views'));
app.set('public', path.join(__dirname, '/public'));

// // listening
app.listen(port, () => {
  console.log(`Server is listening on port : ${port}`);
});

app.get('/', (req, res) => {
  app.use(express.static(path.join(__dirname, 'public')));
  res.render('home.ejs');
});

console.log(task);
