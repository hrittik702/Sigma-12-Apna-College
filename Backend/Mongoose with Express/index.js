const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');

// automatic by code
const { connect } = require('node:http2');
const { type } = require('node:os');
const { stringify } = require('node:querystring');
const { parse } = require('node:path');

const port = 8080;

// usage
const app = express();
const chat = require('./models/chats');
app.use(methodOverride('_method'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '/views'));
app.set('public', path.join(__dirname, '/public'));
app.use(express.static(path.join(__dirname, '/public'))); //serving static files

//for accessing post data
app.use(express.urlencoded({ extended: true }));
app.listen(port, () => {
  console.log('<------ Server is listening --------->');
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

main()
  .then(() => {
    console.log('Connection is Establish with MongoDB');
  })
  .catch((err) => {
    console.log(err);
  });

app.get('/', (req, res) => {
  res.send('All right !');
});

app.get('/home', (req, res) => {
  res.send('This is your home directory !');
});

// index route
app.get('/chats', async (req, res) => {
  let chats = await chat.find();
  res.render('index.ejs', { chats });
});

// new route
app.get('/chats/new', (req, res) => {
  res.render('newChat.ejs');
});

// create route
app.post('/chats', async (req, res) => {
  let { from, to, message } = req.body;
  let newChat = new chat({
    from: from,
    to: to,
    message: message,
    date: new Date(),
  });
  console.log(newChat);
  newChat.save();
  res.redirect('/chats');
});

// delete route
app.delete('/chats/:id/delete', async (req, res) => {
  const { id } = req.params;
  console.log(id);
  let deletedChat = await chat.findByIdAndDelete(id);
  res.redirect('/chats');
});

app.get('/chats/:id/edit', async (req, res) => {
  let { id } = req.params;
  console.log(id);
  let editChat = await chat.findById(id);
  console.log(editChat);
  res.render('edit.ejs', { editChat });
});

app.put('/chats/:id/edit', async (req, res) => {
  let { id } = req.params;
  let { newMsg } = req.body;
  let newDate = new Date();
  let newChat = await chat.findByIdAndUpdate(
    id,
    { message: newMsg, updateDate: newDate },
    { new: true }
  );
  console.log(newChat);
  res.redirect('/chats');
});
