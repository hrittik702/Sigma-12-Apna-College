const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const post = require('./models/post');
const port = 8080;
const app = express();

app.set('view engine', 'ejs');
app.set('public', path.join(__dirname, '/public'));
app.set('views', path.join(__dirname, '/views'));
app.set('includes', path.join(__dirname, 'public/includes'));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, '/public')));
app.use(express.urlencoded({ extended: true }));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/quora');
}

main()
  .then(() => {
    console.log('Connection Ok');
  })
  .catch((err) => {
    console.log(error);
  });

app.listen(port, (req, res) => {
  console.log('Server is Active');
});

// index route
app.get('/quora', async (req, res) => {
  let posts = await post.find();
  res.render('quora.ejs', { posts });
});

// new post route
app.get('/quora/newPost', async (req, res) => {
  res.render('newPost.ejs');
});

app.put('/quora/newPost', async (req, res) => {
  const { user, postMsg } = req.body;
  let date = new Date();
  await post.insertOne({ user: user, postMsg: postMsg, createTime: date });
  res.redirect('/quora');
});

// edit route
app.get('/quora/:id/edit', async (req, res) => {
  const { id } = req.params;
  let editPost = await post.findById(id);
  res.render('editPost.ejs', { editPost });
});

app.put('/quora/:id/edit', async (req, res) => {
  const { id } = req.params;
  let { newPostMsg } = req.body;
  let editPost = await post.findByIdAndUpdate(id, { postMsg: newPostMsg }, { new: true });
  console.log(editPost);
  res.redirect('/quora');
});

//destroy route
app.delete('/quora/:id/delete', async (req, res) => {
  const { id } = req.params;
  let deletedPost = await post.findByIdAndDelete(id);
  res.redirect('/quora');
});
