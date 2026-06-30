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

function playRound(humanChoice, computerChoice) {
    // 1. Make the human choice case-insensitive by converting it to lowercase
    const human = humanChoice.toLowerCase();
    const computer = computerChoice; // Computer choice is already lowercase from getComputerChoice

    // 2. Check for a tie first
    if (human === computer) {
        console.log(`It's a tie! Both chose ${human}.`);
        return;
    }

    // 3. Determine the winner and increment the scores
    if (
        (human === "rock" && computer === "scissors") ||
        (human === "paper" && computer === "rock") ||
        (human === "scissors" && computer === "paper")
    ) {
        console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
        humanScore++; // Increments the global human score variable
    } else {
        console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
        computerScore++; // Increments the global computer score variable
    }
}

let humanScore = 0;
let ComputerScore = 0;
