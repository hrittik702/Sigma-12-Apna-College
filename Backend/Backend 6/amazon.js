const mongoose = require('mongoose');

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}

main()
  .then((res) => {
    console.log('<-=-=-=-=-=- Connection is Successful -=-=-=-=-=->');
  })
  .catch((err) => {
    console.log(err);
  });

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
  },
  price: {
    type: String,
    required: true,
  },
});

const book = mongoose.model('book', bookSchema);

book
  .insertOne({ title: 'One day with You', author: 'Hrittik Maurya', price: 300 })
  .then((res) => {
    console.log('Insert Ok!');
  })
  .catch((err) => {
    console.log('Error occur : ', err);
  });

// mongoose.connection.close();
