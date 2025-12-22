let userScore=0;
let comScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userScoreP=document.querySelector("#user-score");
const compScoreP=document.querySelector("#com-score");

const genCompChoice=()=>{
    let options=["rock","paper","scissors"];
    const ranIdx=Math.floor(Math.random()*3);
    return options[ranIdx];
}

const restartBtn = document.querySelector("#restart-btn");

restartBtn.addEventListener("click", () => {
    userScore = 0;
    comScore = 0;

    userScoreP.innerText = 0;
    compScoreP.innerText = 0;

    msg.innerText = "Play your move";
    msg.classList.remove("win", "lose", "draw");
    msg.style.backgroundColor = "#081b31";
});


const showWinner = (userWin, userChoice, compChoice) => {
    msg.classList.remove("win", "lose", "draw");

    if (userWin) {
        userScore++;
        userScoreP.innerText = userScore;
        msg.innerText = `You Won 🎉 ${userChoice} beats ${compChoice}`;
        msg.classList.add("win");
    } else {
        comScore++;
        compScoreP.innerText = comScore;
        msg.innerText = `You Lost  ${compChoice} beats ${userChoice}`;
        msg.classList.add("lose");
    }
};



const playGame=(userChoice)=>{
    console.log("user choice =",userChoice);
    const compChoice=genCompChoice();
    console.log("Computers choice = ",compChoice);

    if(userChoice===compChoice){
         msg.innerText = "It's a Draw 🤝 Play Again!";
    msg.classList.remove("win", "lose");
    msg.classList.add("draw");
    }
    else{
        let userWin=true;
        if(userChoice==="rock"){
            userWin = compChoice==="paper"?false:true;
        } else if(userChoice==="paper"){
            userWin = compChoice==="scissors"?false:true;
        }
        else{
            userWin = compChoice==="rock"?false:true;
        }
        showWinner(userWin, userChoice, compChoice);
    }


}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    })
})
