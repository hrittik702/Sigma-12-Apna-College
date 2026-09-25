// const student = {
//   name: "Hrittik",
//   class: "3rd Year",
//   degree: "B.Tech",
//   marks: [95, 96, 94, 80, 77],
//   percent: this, //global scope
//   // Methods
//   getName: function () {
//     console.log(this);
//     return this.name;
//   },
//   hello: () => {
//     console.log(this);
//     return this.name;
//   },
// };

// const sum = (a, b) => a + b;

// console.log("hi there,");
// setTimeout(() => {
//   console.log("I'm Hrittik");
// }, 2000);

// let id = setInterval(() => {
//   console.log("hi there! I'm Hrittik!");
// }, 2000);

// let id2 = setInterval(() => {
//   console.log("hi there! I'm Hrittik!");
// }, 5000);

// console.log(id);
// console.log(id2);

// clearInterval(id);

// QUes 1
// const sqrt = (n) => n * n;
// let id = setInterval(() => {
//   console.log("Hello World!");
// }, 2000);

// setTimeout(() => {
//   clearInterval(id);
//   console.log("Cleared!");
// }, 10000);

// Assignment 1
const arrayAverage = (arr) => {
  let avg = 0;
  for (item of arr) {
    avg += item;
  }
  return avg / 5;
};

const isEven = (n) => {
  if (n % 2 == 0) return "Even!";
  return "Not Even!";
};

const object = {
  message: `Hello World!`,
  logMessage() {
    console.log(this.message);
  },
};

setInterval(object.logMessage(), 1000);
