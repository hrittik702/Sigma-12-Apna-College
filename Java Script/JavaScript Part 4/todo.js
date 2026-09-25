let todo = [];
let request = prompt("Choose a Option : ");

while (true) {
  if (request == "quit") {
    console.log("Quiting App!");
    break;
  }
  if (request == "add") {
    let task = prompt("Enter Task : ");
    todo.push(task);
    console.log(`Task Added!`);
    request = prompt("Choose a Option : ");
  } else if (request == "list") {
    console.log("-------------------");
    for (let i = 0; i < todo.length; i = i + 1) {
      console.log(i + 1, todo[i]);
    }
    console.log("-------------------");
    request = prompt("Choose a option : ");
  }
}
