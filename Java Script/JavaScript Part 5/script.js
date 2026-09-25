// // function dice() {
// //   console.log(Math.floor(Math.random() * 6) + 1);
// // }

// // dice();

// //create a object car
// const car = {
//   name: "Maruti",
//   model: "M34 XUV",
//   color: "Black",
// };

// const person = {
//   name: "Hrittik Maurya",
//   age: 23,
//   city: "Gorakhpur",
// };

// console.log("Hrittik Maurya");
// console.warn("Flaw");
// console.error("Error");
// console.table([
//   ["HTML", "CSS", "Bootstrap"],
//   ["C++", "JavaSCript", "Java", "Python"],
// ]);

// if ("0") {
//   console.log("True");
// } else {
//   console.log("False");
// }

// let arr = ["hrittik", 23, "Gorakhpur", 9026990205];
// for (item of arr) {
//   console.log(item);
// }

let projects = [
  {
    name: "Connect Karo",
    start_Date: "29 July",
    end_Date: "05 August",
    git_Link: "https://github.com/hrittik702/Connect-Karo",
    live_Link: "https://connect-karo-xi.vercel.app",
  },
  {
    name: "Hrittik Maurya",
    start_Date: "16 June",
    end_Date: "01 July",
    git_Link: "https://github.com/hrittik702/Spotify-Clone",
    live_Link: "https://spotify-hrittik.vercel.app",
  },
  {
    name: "Google Antigravity",
    start_Date: "11 June",
    end_Date: "16 June",
    git_Link: "https://github.com/hrittik702/Google-Antigravity-Clone",
    live_Link: "https://google-antigravity-clone.vercel.app",
  },
];

const container = document.getElementById("projects-container");
container.innerHTML = "";

projects.forEach((project) => {
  const projectCard = `
  <div class="project-card">
    <h2>${project.name}</h2>
    <p>
      Timeline : ${project.start_Date} - ${project.end_Date}
    </p>
    <br>
    <a href="${project.git_Link}">Github Repo</a>
    <br>
    <a href="${project.live_Link}">Live Demo</a>
  </div>
  `;
  container.insertAdjacentHTML("beforeend", projectCard);
});
