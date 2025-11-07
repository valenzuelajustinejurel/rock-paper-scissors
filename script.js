// Create a function called getComputerChoice
// Generate a random number 1 to 3
// If the number is 1 then return rock
// If the number is 2 then return paper
// If the number is 3 then return scissor
// Else print not in the option
// Create a two  global variable for the score of human and computer
let humanScore = 0;
let computerScore = 0;

// Generate a Random number ranges from 1 to 3
let getComputerChoice = () => {
  let randomNum = Math.floor(Math.random() * 3 + 1);
  switch (randomNum) {
    case 1:
      return "Rock";
      break;
    case 2:
      return "Paper";
      break;
    case 3:
      return "Scissor";
      break;
    default:
      return "not in the option";
  }
};

// Create a function called getHumanChoice
// Get the input using prompt method
// Return the inputed value

let getHumanChoice = () => {
  let choice = prompt("Type your answer. (Rock, Paper, or Scissor)");
  return choice;
};

// Create a single round function that takes human and computer answers or choices
// Create the logic of Rock Paper Scissors
// Rock is greater than Scissor
// Paper is greater than Rock
// Scissor is greater than Paper
// Equal value is draw

let playRound = (humanChoice, computerChoice) => {
  switch (true) {
    case humanChoice === "rock" && computerChoice === "scissor":
      console.log("You Won! Rock beats Scissor");
      humanScore += 1;
      break;
    case humanChoice === "paper" && computerChoice === "rock":
      console.log("You Won! Paper beats Rock");
      humanScore += 1;
      break;
    case humanChoice === "scissor" && computerChoice === "paper":
      console.log("You Won! Scissor beats Paper");
      humanScore += 1;
      break;
    case humanChoice === "scissor" && computerChoice === "rock":
      console.log("You Lose! Rock beats Scissor");
      computerScore += 1;
      break;
    case humanChoice === "rock" && computerChoice === "paper":
      console.log("You Lose! Paper beats Rock");
      computerScore += 1;
      break;
    case humanChoice === "paper" && computerChoice === "scissor":
      console.log("You Lose! Scissor beats Paper");
      computerScore += 1;
      break;
    case humanChoice === computerChoice:
      console.log("Draw!");
      break;
    default:
      console.log("Input is not acceptable!");
  }
};

let playGame = (num = 5) => {
  for (let i = 0; i < num; i++) {
    const computerSelection = getComputerChoice().toLowerCase();
    const humanSelection = getHumanChoice().toLowerCase();
    playRound(humanSelection, computerSelection);
    console.log(humanScore);
    console.log(computerScore);
  }
};

playGame();
