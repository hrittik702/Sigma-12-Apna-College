// Ques 1
let num = 22;
if (num % 10 === 0) console.log("Good");
else console.log("Bad");

// ques 2
let name = prompt("Enter your name : "),
  age = prompt("Enter your age : ");
let msg = `Hello ${name} !, Your age is ${age}.`;
alert(msg);

// Ques 3
let quarter = 2;
switch (quarter) {
  case 1:
    console.log("January, February, March");
    break;
  case 2:
    console.log("April, May, June");
    break;
  case 3:
    console.log("July, August, September");
    break;
  case 4:
    console.log("October, November, December");
    break;
  default:
    console.log("Not a valid quarter!");
}

// Ques 4 -> Golden String
let str = "bpple";
if ((str[0] === "a" || str[0] === "A") && str.length >= 5) {
  console.log("Golden String");
} else {
  console.log("Not a golden string!");
}

//Ques 5 -> Largest of 3
let a = 3,
  b = 7,
  c = 9;
if (a > b && a > c) console.log(`a = ${a} is greatest`);
else if (b > c) console.log(`b=${b} is greatest`);
else console.log(`c=${c} is greatest`);

//Ques 6 -> 2 numbre same last digit
let num1 = 122,
  num2 = 434;
if (num1 % 10 === num2 % 10) {
  console.log("Yes! both have same last digit!");
} else {
  console.log("No! both have same last digit!");
}

let day = 22;
switch (day % 7) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 0:
    console.log("Sunday");
    break;
  default:
    console.log("Not a valid day!");
}
