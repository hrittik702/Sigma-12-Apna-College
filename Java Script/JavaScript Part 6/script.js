function rollDice() {
  const num = Math.floor(Math.random() * 6) + 1;
  console.log(num);
}

function factorial(n) {
  let product = 1;
  for (let i = 1; i <= n; i++) {
    product *= i;
  }
  return product;
}

console.log(factorial(5));

function avg(a, b, c) {
  console.log(`Avg : ${(a + b + c) / 3}`);
}

function multiTable(n) {
  for (let i = 1; i <= 10; i++) {
    console.log(i * n);
  }
}

function sum(a, b) {
  return a + b;
}

function sumN(n) {
  //   let sum = 0;
  //   while (n > 0) {
  //     sum += n;
  //     n--;
  //   }
  let sum = (n * (n + 1)) / 2;
  return sum;
}

function concatString(arr) {
  let string = "";
  for (let i = 0; i < arr.length; i++) {
    if (i == arr.length - 1) string += arr[i];
    else string += arr[i] + " ";
  }
  return string;
}

let str = concatString(["Hello", "Everyone", "!", "Hrittik", "is", "here"]);

{
  var a = 15;
}

const sum2 = function (a, b) {
  return a + b;
};

function multiGreet(func, n) {
  for (let i = 1; i <= n; i++) {
    func();
  }
}

const greet = function () {
  console.log("Hello!");
};

function oddEvenTest(request) {
  if (request == "odd") {
    return function (n) {
      console.log(!(n % 2 == 0));
    };
  } else if (request == "even") {
    return function (n) {
      console.log(n % 2 == 0);
    };
  } else {
    console.log("Invalid Request!");
  }
}

const odd = oddEvenTest("odd");
const even = oddEvenTest("even");

const calculator = {
  add: function (a, b) {
    return a + b;
  },
  sub: function (a, b) {
    return a - b;
  },
};

const NewCalc = {
  add(a, b) {
    return a + b;
  },
  sub(a, b) {
    return a - b;
  },
};
