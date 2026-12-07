let humanScore = 0;
let computerScore = 0;
let roundNumber = 0;
//global variables

const buttons = document.querySelectorAll('button')

buttons.forEach(button =>{
    button.addEventListener('click', function(){
        playRound(button.value)
    })
})
//the rock/paper/scissors buttons, they don't need to be declared individually as constants
//we use their values to play a round
const humanInput = document.getElementById('rpsform')

rpsform.addEventListener('submit', (e) => {
    e.preventDefault();
  const humanChoice = (rpsbox.value).toLowerCase().trim();
   if (
      humanChoice !== "rock" &&
      humanChoice !== "paper" &&
      humanChoice !== "scissors"
    ) {
      alert("Please type rock, paper, or scissors only!");
    }
    else {
        playRound(humanChoice);

    }
});

//input button which allows us to alternatively use typed player input to play a round
//the 'e' here is 'event' prevent default to avoid refreshing
//this is so that the form will take both 'submit' (clicking the button with the value submit)
//and 'submit' (pressing enter)

const gameoutcome = document.getElementById('gameoutcome');
const overlay = document.getElementById('overlay');

function isGameOver() {
    if (humanScore === 5 || computerScore === 5) {
        overlay.style.display = "block";
        if (humanScore > computerScore) {
            gameoutcome.textContent = "Congrats! You won the game!";
        } else {
            gameoutcome.textContent = "Too bad! You just lost the game!"
        }

    }
}


//allows us to turn our overlay on and declare a winner
//and prevent any more buttons from being clicked when someone has 5 points
//we declare gameoutcome and overlay as constants so we can turn the overlay on and off
//and set the text content to what we want like we're doing here

const restart = document.getElementById('restart');
restart.addEventListener('click', restartGame);

function restartGame() {
    overlay.style.display = "none";
    computerScore = 0;
    humanScore = 0;
    roundNumber = 0;}

//The button that pops up to let you turn the overlay back off and resets the game.


function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"]
    return choices[Math.floor(Math.random() * choices.length)]
}



function playRound(humanChoice) {
    let computerChoice = getComputerChoice() 
    let result = ""

    if ((humanChoice == 'rock' && computerChoice == 'scissors') ||
        (humanChoice == 'scissors' && computerChoice == 'paper') ||
        (humanChoice == 'paper' && computerChoice == 'rock')) {
        
        humanScore += 1
        roundNumber += 1
        result = ('You win! You picked ' + humanChoice + ' and it beats ' + computerChoice + '!'
            + "<br><br>Player score: " + humanScore + "<br>Computer score: " + computerScore +
          "<br>This is round number: " + roundNumber)

        if (humanScore == 5) {
            result += '<br><br>You won the game!'
            isGameOver();
        
        }
    }
    else if (humanChoice == computerChoice) {
      roundNumber += 1
        result = ('It\'s a tie. You both chose ' + humanChoice +'.'
            + "<br><br>Player score: " + humanScore + "<br>Computer score: " + computerScore +
            "<br>This is round number: " + roundNumber)
    }
    else {
        computerScore += 1
        roundNumber += 1
        result = ('You lose! The computer picked ' + computerChoice + ' and it beats ' + humanChoice + '.'
            + "<br><br>Player score: " + humanScore + "<br>Computer score: " + computerScore +
            "<br>This is round number: " + roundNumber)

        if (computerScore == 5) {
            result += '<br><br>You lost the game!'
            isGameOver();
        }
    }

    document.getElementById('result').innerHTML = result
    return
}

 

