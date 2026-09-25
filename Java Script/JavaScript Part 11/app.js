function one() {
  return 1;
}

function two() {
  return one() + one();
}

function three() {
  let ans = two() + one();
  console.log(ans);
}

// callstack
// three();

// callback hell
const h1 = document.querySelector('h1');

function changeColor(c1, interval) {
  setTimeout(() => {
    h1.style.color = `${c1}`;
  }, interval);
}

// It executes all at once
// changeColor('red', 1000);
// changeColor('yellow', 1000);
// changeColor('blue', 1000);
// changeColor('green', 1000);
// changeColor('orange', 1000);
// changeColor('lavender', 1000);

// // We have to keep track of timeline
// changeColor('red', 1000);
// changeColor('yellow', 2000);
// changeColor('blue', 3000);
// changeColor('green', 4000);
// changeColor('orange', 5000);
// changeColor('lavender', 6000);

// so we use callback instead
// function changeColor2(c1, interval, nextColor) {
//   setTimeout(() => {
//     h1.style.color = `${c1}`;
//     if (nextColor) nextColor();
//   }, interval);
// }

// changeColor2('red', 1000, () => {
//   changeColor2('green', 1000, () => {
//     changeColor2('orange', 1000);
//   });
// });

function changeColor3(color, delay, nextColor) {
  return new Promise((success, failure) => {
    success = () => {
      h1.style.color = color;
      console.log('Color Changes');
    };
    failure = () => {
      console.log('Failed to change color!');
    };
  });
}

changeColor3('red', 1000)
  .then((result) => {
    console.log('result', result);
  })
  .catch((error) => {
    console.log('error : ', error);
  });

changeColor3('red', 1000).then;

// Internet speed promises
let internetSpeed = () => {
  return Math.floor(Math.random() * 10) + 1;
};

const isSave = () => {
  console.log('Data is saved');
};

const isFail = () => {
  console.log('Failed to save Data!');
};

function saveData(data, profilePhoto) {
  if (internetSpeed() >= 5) {
    isSave();
    if (internetSpeed() >= 5) {
      isSave();
    } else {
      isFail();
    }
  } else {
    isFail();
  }
}

function saveData2(data) {
  return new Promise((success, failure) => {
    if (internetSpeed() > 4) {
      success('Success : Data is saved!'); //result
    } else {
      failure('Failure : Failed to saved Data!'); //failure
    }
  });
}

let request = saveData2(5);
request
  .then((result) => {
    console.log('Data 1 Saved!', result);
    return saveData2(5);
  })
  .then((result) => {
    console.log('Data 2 saved!', result);
  })
  .catch((error) => {
    console.log('Error : ', error);
  });
