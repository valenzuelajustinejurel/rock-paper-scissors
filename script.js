// Create a function called getComputerChoice
// Generate a random number 1 to 3
// If the number is 1 then return rock
// If the number is 2 then return paper
// If the number is 3 then return scissor
// Else print not in the option

let randomNum = Math.floor(Math.random() * 3 + 1);
console.log(randomNum);

let getComputerChoice = (randomNum) => {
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

console.log(getComputerChoice(randomNum));
