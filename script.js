// 1. Helper function to get computer choice (returns lowercase to keep things simple)
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * 3);
    if (randomIndex === 0) return "rock";
    if (randomIndex === 1) return "paper";
    return "scissors";
}

// 2. Helper function to get human choice (adds return keyword)
function getHumanChoice() {
    return prompt("Please choose between Rock, Paper, or Scissors:");
}

// 3. Main Game function encapsulating state and round logic (as per Step 6)
function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    // Moving playRound inside gives it direct access to humanScore and computerScore
    function playRound(humanChoice, computerChoice) {
        // Handle case where user hits cancel or types nothing
        if (!humanChoice) {
            console.log("No choice made! Computer wins this round.");
            computerScore++;
            return;
        }

        const human = humanChoice.toLowerCase();
        const computer = computerChoice; // Already lowercase from getComputerChoice

        if (human === computer) {
            console.log(`It's a tie! Both chose ${human}.`);
            return;
        }

        if (
            (human === "rock" && computer === "scissors") ||
            (human === "paper" && computer === "rock") ||
            (human === "scissors" && computer === "paper")
        ) {
            console.log(`You win this round! ${human} beats ${computer}.`);
            humanScore++;
        } else {
            console.log(`You lose this round! ${computer} beats ${human}.`);
            computerScore++;
        }
    }

    // Play 5 rounds using the loop
    for (let i = 0; i < 5; i++) {
        console.log(`--- Round ${i + 1} ---`);

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        
        playRound(humanSelection, computerSelection);
        console.log(`Score -> You: ${humanScore} | Computer: ${computerScore}\n`);
    }

    // Declare final grand winner
    console.log("=== FINAL RESULT ===");
    if (humanScore > computerScore) {
        console.log(`Game Over! You win the game ${humanScore} to ${computerScore}! 🎉`);
    } else if (computerScore > humanScore) {
        console.log(`Game Over! The computer wins the game ${computerScore} to ${humanScore}. 🤖`);
    } else {
        console.log(`Game Over! It's a grand tie game at ${humanScore} all!`);
    }
}

// Start the game!
playGame();