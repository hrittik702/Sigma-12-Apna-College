let light = "red";
if (light === "red") {
  console.log("Stop! light is red.");
} else if (light === "yellow") {
  console.log("Wait! light is yellow.");
} else if (light === "green") {
  console.log("Go! light is green.");
} else {
  console.log("Fuck you! Not a valid light");
}

// popcorn price tracker
let size = "L";
if (size === "XL") {
  console.log("Price is 250.");
} else if (size === "L") {
  console.log("Price is 200.");
} else if (size === "M") {
  console.log("Price is 100.");
} else if (size === "S") {
  console.log("Price is 50.");
} else {
  console.log("Not a valid Size!");
}

// three number
let a = 8,
  b = 6,
  c = 3;
if (a > b) {
  if (a > c) console.log(`${a} is greatest`);
  else console.log(`${c} is greatest`);
} else if (b > c) {
  console.log(`${b} is greatest`);
} else {
  console.log(`${c} is greatest`);
}

// GOod string
// condition str[0]==='a' & str.length > 3

let str = "asss";
if (str[0] === "a" && str.length > 3) {
  console.log("It is Good String!");
} else {
  console.log("Not a good string!");
}
