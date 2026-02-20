function getComputerChoice(){
    let ch= Math.random()*3
    ch = Math.floor(ch)
    if(ch == 0){
        return("rock")
    }
    else if(ch == 1){
        return("paper")
    }
    else{
        return("scissor")
    }
}



function getHumanChoice(){
    let usch = prompt("Entery your choice:")
    return usch
}


let humanScore = 0
let computerScore = 0

function playRound(humanChoice,computerChoice){
    humanChoice = humanChoice.toLowerCase()
    if(humanChoice=="rock" && computerChoice=="paper"){
        computerScore++
        return("Computer Won!")
    }
    else if(humanChoice==="paper" && computerChoice=="scissor"){
        computerScore++
        return("Computer Won!")
    }
    else if(humanChoice==="scissor" && computerChoice=="rock"){
        computerScore++
        return("Computer Won!")
    }
    else if(humanChoice==="paper" && computerChoice=="rock"){
        humanScore++
        return("You Won!")
    }
    else if(humanChoice==="scissor" && computerChoice=="paper"){
        humanScore++
        return("You Won!")
    }
    else if(humanChoice=="rock" && computerChoice=="scissor"){
        humanScore++
        return("You Won!")
    }
    else{
        return("It's a tie!")
    }
}

const humanSelection = getHumanChoice()
console.log("Human Choose:"+humanSelection)
const computerSelection = getComputerChoice()
console.log("Computer Choose:"+computerSelection)
console.log(playRound(humanSelection,computerSelection))
console.log(humanScore,computerScore)