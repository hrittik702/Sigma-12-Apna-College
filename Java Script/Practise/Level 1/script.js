// TODO Level 1: Variables, Data Types & Operators (15 Questions)
// Swap two variables without using a third variable.
let a = 3,
  b = 5;
let swap = (a, b) => {
  a = a + b;
  b = a - b;
  a = a - b;
  console.log('a =', a, ' b =', b);
};

// Check whether a number is even or odd.
let num = 5;
const isEvenOdd = (n) => {
  if (n % 2 === 0) console.log(`${n} is even`);
  else console.log(`${n} is odd`);
};

// Find the largest of three numbers.
const largestAmongThree = (a, b, c) => {
  a > b ? (a > c ? console.log(a) : console.log(c)) : b > c ? console.log(b) : console.log(c);
};

// Calculate simple interest.
const si = (principal, rateOfInterest, timeInYear) => {
  return (principal * rateOfInterest * timeInYear) / 100;
};

// Convert Celsius to Fahrenheit.
const celToFr = (celsius) => {
  return (9 * celsius) / 5 + 32;
};

// Check whether a year is a leap year.
const isLeapYear = (year) => {
  if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) return true;
  return false;
};

// Find the remainder without using %.
const findRemainder = (num, div) => {
  return `remainder = ${num - Math.floor(num / div) * div}`;
};

// Reverse the sign of a number.
const reverseSign = (num) => {
  if (num === 0) return `${num} is neither positive nor negative`;
  return -num;
};

// Check if a value is null, undefined, or NaN.
const checkValue = (num) => {
  if (num === null) return `null`;
  else if (num === undefined) return `undefined`;
  else if (num === NaN) return `Nan`;
  return `number`;
};

// Demonstrate type coercion with different examples.

// Explain == vs === with code.
let x = 3;
let y = '3';
console.log(x == y);
console.log(x === y);

// Convert a string to a number in three different ways.
// -> Method 1
let number = '2345';
console.log(parseInt(number));

// -> Method 2
console.log(typeof number);

// -> Method 3
// Convert a number to a string.
const numToString = (num) => {
  let str = '';
  while(num>0){
    let digit = num%10;
  }
};
// Find the data type of different values.
// Predict the output of tricky expressions.
