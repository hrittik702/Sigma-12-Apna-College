// TODO Level 2: Conditionals (15 Questions)
// Grade calculator.
const gradeCalc = (nums) => {
  let grade = 0;
  for (num of nums) {
    grade += num;
  }
  grade /= nums.length;
  console.log(grade);
  if (grade > 90 && grade < 100) return `A`;
  else if (grade > 70 && grade < 90) return `B`;
  else if (grade > 50 && grade < 70) return `c`;
  else if (grade > 33 && grade < 50) return `D`;
  else if (grade < 33) return `Fail`;
};

// ATM withdrawal validation.
class atmCard {
  constructor(cardNo, pin) {
    this.cardNo = cardNo;
    this.pin = pin;
  }

  getCard() {
    return this.cardNo;
  }

  getPin() {
    return this.pin;
  }
}

const bankDetails = [];

let randomCardNo = () => {
  let card = Math.floor(Math.random() * 10000000000) + 1;
  let pin = Math.floor(Math.random() * 10000) + 1;
  const newAtm = new atmCard(card, pin);
  bankDetails.push(newAtm);
};

for (let i = 0; i < 20; i++) {
  randomCardNo();
}
let i = 1;
const atmValidation = (cardNo) => {
  for (cards of bankDetails) {
    if (cardNo === cards.cardNo) {
      let pin = prompt('Enter your pin');
      console.log(`Entered Pin : ${pin}`);
      if (pin == cards.pin) {
        console.log('You are Validated!');
        setTimeout(() => {
          console.log('Take the cash!');
        }, 2000);
      } else {
        console.log('You Entered Wrong Pin');
        i++;
        if (i <= 3) atmValidation(cardNo);
      }
    }
  }
};

// Traffic signal simulator.
const lights = ['red', 'green', 'yellow'];
const trafficLight = (color) => {
  color === 'red'
    ? console.log('Stop! Its red light')
    : color === 'green'
      ? console.log('Go! Its green light')
      : color === 'yellow'
        ? console.log('Ready! Its yellow')
        : console.log('Not a valid Color');
};

const traffic = () => {
  let light = Math.floor(Math.random() * 3);
  trafficLight(lights[light]);
};

// Login authentication.
class user {
  constructor(gmail, password) {
    this.gmail = gmail;
    this.password = password;
  }
}

const users = [];

// Gmail Generator
const char = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890.-';


// Electricity bill calculator.
// BMI calculator.
// Check triangle type.
// Check if a character is vowel or consonant.
// Age eligibility for driving, voting and retirement.
// Menu-driven calculator.
// Nested if practice.
// Switch case calculator.
// Days in a month.
// Check positive, negative or zero.
// Movie ticket pricing.
