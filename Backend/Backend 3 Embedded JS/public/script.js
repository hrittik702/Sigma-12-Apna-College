const btns = document.querySelectorAll('.btns');
for (btn of btns) {
  btn.addEventListener('click', () => {
    console.log('Button was clicked!');
  });
}

console.log('hello!');
