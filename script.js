console.log("Hello World");

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * 3);
    
    if (randomIndex === 0) {
        return "Scissors";
    } else if (randomIndex === 1) {
        return "Rock";
    } else {
        return "Paper";
    }
}

// Notice the () at the end here:
console.log(getComputerChoice());

function getHumanChoice() {
    prompt("Please Choose between Rock, Paper or Scissor")
}

let humanScore = 0;
let ComputerScore = 0;
