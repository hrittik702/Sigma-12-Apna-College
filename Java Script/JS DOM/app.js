let para = document.createElement('p');
para.innerText = "Hey! I'm Red!";
para.style.color = 'red';

let head = document.createElement('h3');
head.innerText = 'Hey! I am a blue h3';
head.style.color = 'blue';

let box = document.createElement('div');
box.style.border = '2px black';
box.style.backgroundColor = 'pink';
box.innerHTML = `<h1> I am in a div</h1> 
      <p>Me Too!</p>`;

let body = document.querySelector('body');
body.appendChild(head);
body.prepend(para);
body.appendChild(box);
