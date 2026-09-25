while (true) {
  let range = prompt("Choose a Option : ");
  if (range == 1) {
    let randNum = Math.floor(Math.random() * 50) + 1;
    let guessNum = parseInt(prompt("Guess the Number : "));
    let attempt = 1;
    while (true) {
      if (guessNum == randNum) {
        console.log(`You Won! It's ${randNum}. & taken ${attempt} Attempts`);
        break;
      } else {
        if (guessNum < randNum) {
          guessNum = parseInt(
            prompt("Your guess Number is less than My Number. Try Again! "),
          );
          attempt++;
        } else {
          guessNum = parseInt(
            prompt("Your guess Number is greater than My Number. Try Again! "),
          );
          attempt++;
        }
      }
    }
  } else if (range == 2) {
    let randNum = Math.floor(Math.random() * 100) + 1;
    let guessNum = parseInt(prompt("Guess the Number : "));
    let attempt = 1;
    while (true) {
      if (guessNum == randNum) {
        console.log(`You Won! It's ${randNum}. & taken ${attempt} Attempts`);
        break;
      } else {
        if (guessNum < randNum) {
          guessNum = parseInt(
            prompt("Your guess Number is less than My Number. Try Again! "),
          );
          attempt++;
        } else {
          guessNum = parseInt(
            prompt("Your guess Number is greater than My Number. Try Again! "),
          );
          attempt++;
        }
      }
    }
  } else if (range == 3) {
    let randNum = Math.floor(Math.random() * 500) + 100;
    let guessNum = parseInt(prompt("Guess the Number : "));
    let attempt = 1;
    while (true) {
      if (guessNum == randNum) {
        console.log(`You Won! It's ${randNum}. & taken ${attempt} Attempts`);
        break;
      } else {
        if (guessNum < randNum) {
          guessNum = parseInt(
            prompt("Your guess Number is less than My Number. Try Again! "),
          );
          attempt++;
        } else {
          guessNum = parseInt(
            prompt("Your guess Number is greater than My Number. Try Again! "),
          );
          attempt++;
        }
      }
    }
  } else if (range == 4) {
    let randNum = Math.floor(Math.random() * 1000) + 100;
    let guessNum = parseInt(prompt("Guess the Number : "));
    let attempt = 1;
    while (true) {
      if (guessNum == randNum) {
        console.log(`You Won! It's ${randNum}. & taken ${attempt} Attempts`);
        break;
      } else {
        if (guessNum < randNum) {
          guessNum = parseInt(
            prompt("Your guess Number is less than My Number. Try Again! "),
          );
          attempt++;
        } else {
          guessNum = parseInt(
            prompt("Your guess Number is greater than My Number. Try Again! "),
          );
          attempt++;
        }
      }
    }
  } else if (range == 5) {
    console.log("Quiting App!");
    break;
  } else {
    alert("Invalid Choice! Please Enter a Valid Option : ");
  }
}
