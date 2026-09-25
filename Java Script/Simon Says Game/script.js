let gameSeq = [];
let userSeq = [];

let btnStartGame = document.querySelector('nav button');
let boxes = document.querySelectorAll('.box');
const chooseBox = () => {
  let choice = Math.floor(Math.random() * 4);
  return choice;
};
const game = () => {
  let option = chooseBox();
  boxes[option].classList.add('flash');
  gameSeq.push(option);
  setInterval(() => {
    boxes[option].classList.remove('flash');
  }, 1000);
};

let para = document.querySelector('p');
btnStartGame.addEventListener('click', () => {
  let level = 1;
  para.innerText = `Level ${level}`;
  game();
  user();
});

let user = () => {
  for (i of gameSeq) {
    let option = boxes.addEventListener('click', () => {
      console.log(boxes.getAttribute('id'));
    });
    option();
  }
};

// let i = 1;
// let level = 1;
// const startGame = () => {
//   let compMove = [];
//   for (let i = 1; i <= level; i++) {
//     compMove.push(compBox());
//     if (level === 10) break;
//   }
//   for (let i = 0; i <= compMove.length; i++) {
//     setInterval(() => {
//       boxes[i].style.background = 'white';
//     }, 1000);
//   }
//   level++;
//   compChoice.push(compMove);
// };



// // for (let i = 0; i < 5; i++) {
// //   startGame();
// // }
