const mongoose = require('mongoose');
main()
  .then(() => {
    console.log('Connection is Successful');
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

// creating a schema for mongodb
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

// model class
const user = mongoose.model('user', userSchema);

// // inserting user
// const user1 = new user({ name: 'Hrittik', email: 'mmhrittik@gmail.com', age: 23 });
// const user2 = new user({ name: 'Gargi', email: 'gargig734@gmail.com', age: 21 });
// const user3 = new user({ name: 'Milk', email: 'milk711879@gmail.com', age: 21 });
// user1.save().then((res) => {
//   console.log(res, 'is successfully saved in mongo db');
// });
// user2.save();
// user3.save();

// ! Inserting Many
// user
//   .insertMany([
//     {
//       name: 'adam',
//       email: 'adam@yahoo.in',
//       age: 48,
//     },
//     {
//       name: 'eve',
//       email: 'adam@yahoo.in',
//       age: 48,
//     },
//     {
//       name: 'mocha',
//       email: 'mocha@yahoo.in',
//       age: 23,
//     },
//   ])
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// user.find({ age: { $gt: 20 } }).then((data) => {
//   for (const datum of data) {
//     console.log(datum.email);
//   }
// });

// // ! Finding a document
// user.findOne({ age: { $gt: 20 } }).then((data) => {
//   console.log(data);
// });

// user.findById('6a7bf5ba80a9288e352fb0fa').then((data) => {
//   console.log(data);
// });

// // ! Updating a document
// user
//   .updateOne({ name: 'Gargi' }, { age: 25 })
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// user
//   .updateMany({ name: 'Gargi' }, { age: 25 })
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// user
//   .findOneAndUpdate({ name: 'Gargi' }, { age: 22 }, { new: true }) //by default new : false
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// user
//   .findByIdAndUpdate('6a7bf77748c2e0d4c2d95617', { name: 'Gargi Gupta' }, { new: true })
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// deleting
user
  .deleteMany({ age: { $gte: 48 } })
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });


user.findOneAndDelete({name : "mocha"}).then(res=>{
  console.log(res);
})