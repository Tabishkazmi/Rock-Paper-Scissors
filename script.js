let userScore=0;
let compScore=0;
let msg = document.querySelector("#disp-msg");
let message=document.querySelector(".msg-display");
let US = document.querySelector("#user-score");
let CS = document.querySelector("#comp-score");
const choices =document.querySelectorAll(".choice");

const playGame = (userChoice) =>{
 console.log("user's choice is", userChoice);
  const CompChoice=genCompChoice();
 console.log("computer choice is", CompChoice);
 if((userChoice==="rock" && CompChoice ==="scissors")|| (userChoice ==="paper" && CompChoice==="rock")|| (userChoice==="scissors" && CompChoice ==="paper"))
 {
    userScore++;
    US.innerText =userScore;
    msg.innerText=`The User won against computer's ${CompChoice}`;
    message.classList.remove("hide");

 }
 else if (userChoice===CompChoice)
 {
    Draw();
    
 }
 else{
    compScore++;
    CS.innerText= compScore;
    message.classList.remove("hide");
    msg.innerText = `Computer Won with ${CompChoice}`;
   
 }
}  ;

const Draw = () => {
    msg.innerText = "It's a Draw";
    message.classList.remove("hide");

};

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    let idx = Math.floor(Math.random()*3);
    return(options[idx]);
};
choices.forEach((choice)=>{
    choice.addEventListener("click" ,() => {
        const userChoice= choice.getAttribute("id");
       playGame(userChoice);
     
    })
});