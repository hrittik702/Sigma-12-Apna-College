const mongoose = require('mongoose');
const chat = require('./models/chats');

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

const sendMessage = (chats) => {
  chat
    .insertMany(chats)
    .then((res) => {
      console.log('Insert Ok');
    })
    .catch((err) => {
      console.log(err);
    });
};

let chats = [
  {
    from: 'hrittik',
    to: 'gargi',
    message: 'Hi!',
    date: new Date(),
  },
  {
    from: 'gargi',
    to: 'hrittik',
    message: 'Hey!',
    date: new Date(),
  },
  {
    from: 'hrittik',
    to: 'gargi',
    message: 'kya kr rhi ho...',
    date: new Date(),
  },
  {
    from: 'gargi',
    to: 'hrittik',
    message: 'kuch nhi... baithi hu bs',
    date: new Date(),
  },
  {
    from: 'hrittik',
    to: 'gargi',
    message: 'theek hai....',
    date: new Date(),
  },
];

sendMessage(chats);
