// const box = document.querySelector('.box');
// const h1 = document.querySelector('h1');
// box.addEventListener('mouseout', () => {
//   h1.style.color = 'red';
//   box.classList.add('change');
// });

// const input = document.querySelector('input');
// input.addEventListener('keypress', () => {
//   box.classList.remove('change');
// });

// const body = document.querySelector('body');
// // body.addEventListener('scroll', () => {
// //   box.style.background = 'white';
// // });

// window.addEventListener('scroll', () => {
//   const scrolledPixels = window.scrollY;
//   console.log(scrolledPixels);
//   box.style.background = 'red';
//   body.style.backgroundColor = 'white';
// });

// window.addEventListener('load', () => {
//   console.log('page is fully loaded!');
// });

// TODO : question 2
// const btn = document.querySelector('button');
// btn.addEventListener('click', () => {
//   btn.style.backgroundColor = 'green';
// });

// TODO : Question 3
const head = document.querySelector('h1');
const input = document.querySelector('input');
let name = '';

input.addEventListener('keypress', (event) => {
  head.innerText = event.target.value;
  if()
  console.log(event);
});


