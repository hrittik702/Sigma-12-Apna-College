let arr = [1, 3, 6, 2, 4, 7, 5, 9, 10, 8];

function returnElement(array, n) {
  let result = [];
  for (item of array) {
    if (item > n) {
      result.push(item);
    }
  }
  return result;
}

let str = "kashdfkAkjdshfiweri389i43h438953i";
function extractUnique(string) {
  let result = "";
  for (char of string) {
    // let isPresent = true;
    // for (item of result) {
    //   if (char == item) {
    //     isPresent = false;
    //     break;
    //   }
    // }
    // if (isPresent) {
    //   result += char;
    // }
    if (result.indexOf(char) == -1) {
      result += char;
    }
  }
  return result;
}

let group1 = ["Australia", "Germany", "India"];
function largestCountryName(countries) {
  let ans = "";
  for (country of countries) {
    if (ans.length < country.length) {
      ans = country;
    }
  }
  return ans;
}

function countVowels(string) {
  let count = 0;
  for (char of string) {
    if (
      char == "a" ||
      char == "e" ||
      char == "i" ||
      char == "o" ||
      char == "u"
    ) {
      count++;
    }
  }
  return count;
}

function generateRand(start, end) {
  let diff = end - start;
  return Math.floor(Math.random() * diff) + start;
}
