// const arr = [34, 64, 38, 12, 54, 99, 87, 34, 23, 93];
// let max = arr.reduce((first, second) => {
//   if (first < second) return first;
//   else return second;
// });

// console.log(max);

// let mul10 = [10, 20, 30, 40, 50, 65, 70];
// let ans = mul10.every((el) => {
//   return el % 10 == 0;
// });

// console.log(ans);

// console.log(...arr);

// console.log(Math.max(...arr));

// let name = "hrittik maurya";
// console.log(...name);
// let newArr = [...arr];
// console.log(...newArr);

// let odd = [1, 3, 5, 7, 9];
// let even = [2, 4, 6, 8, 10];
// let mix = [...odd, ...even];
// console.log(...mix);

// let data = {
//   email: "mmhrittik@gmail.com",
//   password: "Hrit@2003",
// };

// let newData = { ...data, id: 78 };
// console.log(newData);

// let obj1 = { ...arr };
// console.log(obj1);

// function plus(...args) {
//   return args.reduce((add, el) => {
//     add + el;
//   });
// }

// function sum(a, b, operator = `+`) {
//   let sum = 0;
//   sum = 2 + operator + b;
//   return sum;
// }

// console.log(sum(2, 5));

let superheroes = ["Tony Stark", "Steve", "Hulk", "Spiderman"];

let [ironman, capAmerica, ...others] = superheroes;

console.log(ironman, "\n", capAmerica, ...others);
