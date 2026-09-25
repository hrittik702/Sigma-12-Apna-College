// let i = 0;
// while (i < 5) {
//   console.log(i);
//   i = i + 2;
// }

// //odd number
// let num = 12;
// for (let i = 1; i < num; i++) {
//   if (i % 2 != 0) {
//     console.log(i);
//   }
// }

// let nums = 10;
// for (let i = 1; i <= 10; i++) {
//   console.log(nums * i);
// }

// const favMovie = "Avatar";
// let guess = prompt("Guess my fav Movie : ");
// while (guess != favMovie && guess != "quit") {
//   guess = prompt("Nope! Try Again : ");
// }

// if (guess == favMovie) {
//   alert(`You guessed it right : ${guess}`);
// } else if (guess == "quit") {
//   alert(`You failed! It was ${favMovie}`);
// }

let fruits = [
  ["apple", "banana", "mango", "orange"],
  ["ironman", "spiderman", "captain america"],
];
// for (let j = 0; j < fruits.length; j++) {
//   for (let i = 0; i < fruits[j].length; i++) {
//     console.log(fruits[j][i]);
//   }
// }

for (fruit of fruits) {
  for (i of fruit) {
    console.log(i);
  }
}
