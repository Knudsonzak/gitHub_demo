const prompt = require("prompt-sync")();


console.log("pick your mode")

let pick = Number(prompt("1) Max score or 2) Three lives: "));

if(pick === 1){
    maxScore();
}
else{
    threeLives();
}

function maxScore(){
    let question = 1;
    let num1 = 1;
    let num2 = 2;
    let answer = 0;
    score = 0;

    let sign = "+";
    let signValue = 1;

    while(question <=20){
        
        console.log(num1, sign,num2, "=");

        if(signValue === 1){
            answer = num1 + num2;
        }
        else if(signValue === 2){
            answer = num1 - num2;
        }
        else if(signValue === 3){
            answer = num1 * num2;
        }
        
        let input = prompt("Enter your answer: ")
        
        if(isNaN(Number(input)) || input.trim() === ""){
            question = question +1;
            console.log("Skipped your score is still: ", score)
            num1 = num1 + 1;
            num2 = num2 + 1;

            if(signValue === 1){
                signValue = 2;
                sign = "-";
            }
            else if(signValue === 2){
                signValue = 3;
                sign = "*"
            }
            else if(signValue === 3){
                signValue = 1;
                sign = "+"
            }
            continue;
        }

        input = Number(input);

        if(answer === input){
            score = score + 10;
            question = question + 1;
            console.log("Correct! Your score is: ", score)

            num1 = num1 + 1;
            num2 = num2 + 1;

            if(signValue === 1){
                signValue = 2;
                sign = "-";
            }
            else if(signValue === 2){
                signValue = 3;
                sign = "*"
            }
            else if(signValue === 3){
                signValue = 1;
                sign = "+"
            }
        }
        else{
            score = score -5; 
            question = question + 1;

            console.log("worng answer! Your score is: ", score)

            num1 = num1 + 1;
            num2 = num2 + 1;

            if(signValue === 1){
                signValue = 2;
                sign = "-";
            }
            else if(signValue === 2){
                signValue = 3;
                sign = "*"
            }
            else if(signValue === 3){
                signValue = 1;
                sign = "+"
            }
        }

    }
    console.log("Game over! your score:", score)
}

function threeLives(){
    let lives = 3;
    let num1 = 1;
    let num2 = 2;
    let answer = 0;
    score = 0;

    let sign = "+";
    let signValue = 1;

    while(lives > 0){
        
        console.log(num1, sign,num2, "=");

        if(signValue === 1){
            answer = num1 + num2;
        }
        else if(signValue === 2){
            answer = num1 - num2;
        }
        else if(signValue === 3){
            answer = num1 * num2;
        }
        
        let input = prompt("Enter your answer: ")
        
        if(isNaN(Number(input)) || input.trim() === ""){
            
            console.log("Skipped your score is still: ", score)
            num1 = num1 + 1;
            num2 = num2 + 1;

            if(signValue === 1){
                signValue = 2;
                sign = "-";
            }
            else if(signValue === 2){
                signValue = 3;
                sign = "*"
            }
            else if(signValue === 3){
                signValue = 1;
                sign = "+"
            }
            continue;
        }

        input = Number(input);

        if(answer === input){
            score = score + 10;
            
            console.log("Correct! Your score is: ", score)

            num1 = num1 + 1;
            num2 = num2 + 1;

            if(signValue === 1){
                signValue = 2;
                sign = "-";
            }
            else if(signValue === 2){
                signValue = 3;
                sign = "*"
            }
            else if(signValue === 3){
                signValue = 1;
                sign = "+"
            }
        }
        else{
            score = score -5; 
            lives= lives - 1

            console.log("worng answer! Your score is: ", score)

            num1 = num1 + 1;
            num2 = num2 + 1;

            if(signValue === 1){
                signValue = 2;
                sign = "+";
            }
            else if(signValue === 2){
                signValue = 3;
                sign = "-"
            }
            else if(signValue === 3){
                signValue = 4;
                sign = "*"
            }
            else if(signValue === 4){
                signValue = 1;
                sign = "/"
            }
        }

    }
    if(lives === 0){
        console.log("Game over! your score:", score)
    }
    
}