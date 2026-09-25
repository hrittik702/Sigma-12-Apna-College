// let heading = document.querySelector('h1');
// let box = document.querySelectorAll('.box');
// let btn = document.querySelector('button');
// let inpt = document.querySelector('input');

// // let rand = () => {
// //   return Math.floor(Math.random() * 255) + 1;
// // };

// let pallet = () => {
//   let red = Math.floor(Math.random() * 255);
//   let green = Math.floor(Math.random() * 255);
//   let blue = Math.floor(Math.random() * 255);
//   return `rgb(${red},${green},${blue})`;
// };

// inpt.addEventListener('keypress', (event) => {
//   console.log(event.code);
//   console.log(event.key);
// });

// btn.addEventListener('click', (event) => {
//   let colors = [pallet(), pallet(), pallet(), pallet(), pallet()];
//   console.log(event);
//   heading.innerHTML = 'You can Choose this!';
//   for (let i = 0; i < 5; i++) {
//     box[i].style.background = colors[i];
//   }
// });

// heading.addEventListener('click', () => {
//   heading.style.color = pallet();
// });

// inpt.addEventListener('input', () => {
//   let para = document.querySelector('#container p');
//   para.innerHTML = inpt.value;
// });

let h1 = document.querySelector('h1');
let body = document.querySelector('body');
let lastKnownPosition = 0;
let ticking = false;

function print(scrollPosition) {
  console.log(`Yes its working! ${scrollPosition}`);
}

document.addEventListener('mouseout', (event) => {
  lastKnownPosition = window.scrollY;
  if (!ticking) {
    setTimeout(() => {
      print(lastKnownPosition);
      h1.style.color = 'red';
    }, 20);
    ticking = true;
  }
});
