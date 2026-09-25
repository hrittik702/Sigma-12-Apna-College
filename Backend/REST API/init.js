const mongoose = require('mongoose');
const post = require('./models/post');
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

let posts = [
  {
    user: 'hrittik702',
    postMsg: 'Learning is never done without errors!',
    createTime: new Date(),
  },
  {
    user: 'Zabuja',
    postMsg: 'Words cut deeper than any blade..',
    createTime: new Date(),
  },
];

post
  .insertMany(posts)
  .then(() => {
    console.log('Insert OK');
  })
  .catch((err) => {
    console.log(err);
  });
