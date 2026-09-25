const sum = (a, b) => {
  console.log('i am sum from module math.js');
  return a + b;
};
const mul = (a, b) => a * b;
const pi = 3.14;
const g = 9.8;

let object = {
  sum: sum,
  mul: mul,
  pi: pi,
  g: g,
};

module.exports = object;
