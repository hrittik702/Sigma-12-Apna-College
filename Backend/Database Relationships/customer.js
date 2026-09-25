const { name } = require('ejs');
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const { SocketAddress } = require('net');
const { type } = require('os');
const path = require('path');
const { stringify } = require('querystring');
app.use(express.urlencoded({ extended: true }));

// connect database
const main = async () => {
  await mongoose.connect('mongodb://127.0.0.1:27017/db_relation');
};

main()
  .then(() => {
    console.log('Database is connected!');
  })
  .catch((err) => {
    console.log(err);
  });

// views directory
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '/views'));

// database model
const orderSchema = new mongoose.Schema({
  name: {
    type: String,
    require,
  },
  orders: [
    {
      location: {
        type: String,
      },
      country: {
        type: String,
      },
    },
  ],
});

const user = mongoose.model('user', userSchema);

app.listen(3000, () => {
  console.log('Server is Active');
});

// user
//   .insertOne({
//     name: 'Hrittik',
//     address: [
//       { location: 'Ekla Bazar', country: 'India' },
//       { location: 'Ambedkar Nagar', country: 'India' },
//     ],
//   })
//   .then(() => {
//     console.log('Insert Ok');
//   })
//   .catch((err) => {
//     console.log(err);
//   });

app.get('/', async (req, res) => {
  let users = await user.find();
  res.render('index.ejs', { users });
});
