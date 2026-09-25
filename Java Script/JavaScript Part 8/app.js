// Ques 1 - avg of (sum of square of each element)
let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Method 1 - for each
function getAvg(nums) {
  let avg_Of_Squares = nums.map((el) => {
    return (el * el) / nums.length;
  });
  let sum = 0;
  for (item of avg_Of_Squares) {
    sum += item;
  }
  return sum;
}

// reduce method
let ans = nums.reduce((avg, el) => {
  return avg + (el * el) / nums.length;
}, 0);

// Ques 2
let arr5 = nums.map((el) => {
  return el + 5;
});

// Ques 3
const string = ["hrittik", "harsh", "Chitranshu", "Uplux"];
let stringUpper = string.map((el) => {
  return el.toUpperCase();
});

// Ques 4
function doubleAndReturnArgs(arr, ...args) {
  for (let i = 0; i < args.length; i++) {
    arr.push(args[i]);
    arr.push(args[i]);
  }
  return arr;
}

let playerInfo = {
  id: "7128",
  name: "Dark_Cunning",
  level: "83",
  rankPush: false,
  kd: 8.4,
};

let gun = {
  id: "riffel",
  gunName: "AKM",
  rounds: 30,
  scope: 1,
  scopeType: "red Dot",
};

function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}

let hrittik = mergeObjects(playerInfo, gun);
