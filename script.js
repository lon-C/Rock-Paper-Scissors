
let humanScore = 0
let computerScore = 0

// The function below generates a random pick from rock, paper and scissors.
function getComputerChoice() {
    randomNumber = Math.random()
    
    if (randomNumber < 0.32) {
        return 'rock'
    } else if (randomNumber < 0.66) {
        return  'paper'
    } else {
        return 'scissors'
    }

}
// The function below takes the user input.

// function getHumanChoice() {
//     let choice = prompt('Please type one of the following:rock, paper or scissors');
    
//     return choice;
// }
let getHumanPick = document.querySelector(".buttons");
let getHumanChoice;
getHumanPick.addEventListener("click", (e) => {
    getHumanChoice = e.target.innerText;
    playGame();
});
console.log(getHumanChoice);


// This function compares the choices and decides who won
function playRound(humanChoice, computerChoice) {
    if (humanChoice == computerChoice) {
        return console.log(`It's a Tie! ${humanChoice} VS ${computerChoice}`);
    } else {
        if (humanChoice == 'rock') {
            if (computerChoice == 'scissors') {
                humanScore += 1;
                return console.log('You won! Rock beats Scissors.');
            } else if (computerChoice == 'paper') {
                computerScore += 1;
                return console.log('You lost! Paper beats Rock.');
            }
        } else if (humanChoice == 'paper') {
            if (computerChoice == 'scissors') {
                computerScore += 1;
                return console.log('You lost! Scissors beats Paper.');
            } else if (computerChoice == 'rock') {
                humanScore += 1;
                return console.log('You won! Paper beats Rock.');
            }
        } else if (humanChoice == 'scissors') {
            if (computerChoice == 'paper') {
                humanScore += 1;
                return console.log('You won. Scissors beats Paper')
            } else if (computerChoice == 'rock') {
                computerScore += 1;
                return console.log('You lost. Rock beats Scissors ')
            }
        }
    }   
}

function playGame() {
    //for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice.toLowerCase();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);

    //}
    console.log(`  Total Score: \nYou:${humanScore}   Computer:${computerScore}`);
}




