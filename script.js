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

function getHumanChoice() {
    let choice = prompt
    ('Please type one of the following:rock, paper or scissors').toLowerCase();
    
    return choice;
}

