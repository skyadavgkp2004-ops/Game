let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const message = document.querySelector("#message");
const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");

const compgenchoice = () => {
    const option = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return option[randIdx];

}
const gamedrawn = () => {
    console.log("game drawn");    //isko abb chaho to iss line ko delete kar sakte ho kyuki humee abbb print karne ki jarraurat nhi hai
    message.innerText = ("Game Was Drawn. Play Again")
}
const showWinner = (userwin) => {
    if (userwin) {
        userscore++;
        userscorepara.innerText = userscore;
        console.log("you win!");//        isko abb chaho to iss line ko delete kar sakte ho kyuki humee abbb print karne ki jarraurat nhi hai
        message.innerText = "You Win"
        message.style.backgroundColor = "green";
    }
    else {
        compscore++;
        compscorepara.innerText = compscore;
        console.log("you lose!");            //isko abb chaho to iss line ko delete kar sakte ho kyuki humee abbb print karne ki jarraurat nhi hai
        message.innerText = "You Loose"
        message.style.backgroundColor = "Red";

    }

}
const playgame = (userchoice) => {
    console.log("User choice=", userchoice);
    // now we will generate computer choice 
    const compchoice = compgenchoice();
    console.log("comp choice=", compchoice);



    if (userchoice === compchoice) {
        gamedrawn();

    }

    else {
        let userwin = true;

        if (userchoice === "rock") {
            userwin = compchoice === "paper" ? false : true; // ye importnt hai jara dhayn dena impppppppppppportant
        }
        else if (userchoice === "scissor") {
            userwin = compchoice === "rock" ? false : true;
        }
        else {
            userwin = compchoice === "scissor" ? false : true;
        }
        showWinner(userwin);
    }

};
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    });
});
