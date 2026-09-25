// Ques 1

let arr = [1, 2, 4, 6, 7, 4, 2];
let n = prompt("Enter number : ");
// for (let i = 0; i < n; i++) {
//   if (n < 0) {
//     console.log("Invalid Number");
//     break;
//   }
//   console.log(arr[i]);
// }

console.log(arr.slice(arr.length - n));

// for (let i = arr.length - 1; i >= arr.length - n; i--) {
//   if (n < 0) {
//     console.log("Invalid Number");
//     break;
//   }
//   console.log(arr[i]);
// }

// let str = prompt("Enter string : ");
// if (str == "") {
//   console.log("Blank");
// } else {
//   console.log("Not a blank String");
// }

// if (str[n] === str[n].toLowerCase()) {
//   console.log("Yes Lowercase");
// } else {
//   console.log("Not a LowerCase");
// }

// console.log(str.trim());
for (num in arr) {
  if (n == num) {
    console.log("Yes");
  }
}
