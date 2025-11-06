const prompt = require("prompt-sync")();

function getRndInt(min, max){
    return Math.floor(Math.random()*(max - min + 1))+ min;
}

console.log("pick your mode")


let pick = Number(prompt("1) Max score or 2) Three lives: "));

let difficulty = Number(prompt("Pick your difficulty 1) Easy 2) Medium 3) Hard "));

if(pick === 1){
    maxScore();
}
else{
    threeLives();
}

function maxScore(){
    let question = 1;
    let num1 = getRndInt(1,9);
    let num2 = getRndInt(1,9);
    let num3 = getRndInt(1,9);
    let num4 = getRndInt(1,9);
    let answer = 0;
    score = 0;

    let sign = "-";
    let signValue = 1;

    while(question <=20){
        
        if(difficulty === 2 || difficulty === 3 && signValue ===3){
            console.log(num3, sign ,num4, "=");
        }
        else{
            console.log(num1, sign ,num2, "=");
        }
        


        if(signValue === 1){
            answer = num1 - num2;
        }
        else if(signValue === 2){
            answer = num1 + num2;
        }
        else if(signValue === 3){
            answer = num3 * num4;
        }

        
        
        let input = prompt("Enter your answer: ")
        
        if(isNaN(Number(input)) || input.trim() === ""){
            question = question +1;
            console.log("Skipped your score is still: ", score)
            

            
            if(difficulty === 1){
                signValue = getRndInt(1,2)
                num1 = getRndInt(1,9);
                num2 = getRndInt(1,9);
            }
            else if(difficulty === 2){
                signValue = getRndInt(1,3)
                num1 = getRndInt(1,99);
                num2 = getRndInt(1,99);
                num3 = getRndInt(1,9);
                num4 = getRndInt(1,9);
            }
            else if(difficulty === 3){
                signValue = getRndInt(1,3)
                num1 = getRndInt(1,999);
                num2 = getRndInt(1,999);
                num3 = getRndInt(1,99);
                num4 = getRndInt(1,99);
            }

            if(signValue === 1){
                sign = "-";
            }
            else if(signValue === 2){
                sign = "+"
            }
            else if(signValue === 3){
                sign = "*"
            }
            continue;
        }

        input = Number(input);

        if(answer === input){
            score = score + 10;
            question = question + 1;
            console.log("Correct! Your score is: ", score)

            if(difficulty === 1){
                signValue = getRndInt(1,2)
                num1 = getRndInt(1,9);
                num2 = getRndInt(1,9);
            }
            else if(difficulty === 2){
                signValue = getRndInt(1,3)
                num1 = getRndInt(1,99);
                num2 = getRndInt(1,99);
                num3 = getRndInt(1,9);
                num4 = getRndInt(1,9);
            }
            else if(difficulty === 3){
                signValue = getRndInt(1,3)
                num1 = getRndInt(1,999);
                num2 = getRndInt(1,999);
                num3 = getRndInt(1,99);
                num4 = getRndInt(1,99);
            }

            if(signValue === 1){
                sign = "-";
            }
            else if(signValue === 2){
                sign = "+"
            }
            else if(signValue === 3){
                sign = "*"
            }
        }
        else{
            score = score -5; 
            question = question + 1;

            console.log("wrong answer! Your score is: ", score)

            if(difficulty === 1){
                signValue = getRndInt(1,2)
                num1 = getRndInt(1,9);
                num2 = getRndInt(1,9);
            }
            else if(difficulty === 2){
                signValue = getRndInt(1,3)
                num1 = getRndInt(1,99);
                num2 = getRndInt(1,99);
                num3 = getRndInt(1,9);
                num4 = getRndInt(1,9);
            }
            else if(difficulty === 3){
                signValue = getRndInt(1,3)
                num1 = getRndInt(1,999);
                num2 = getRndInt(1,999);
                num3 = getRndInt(1,99);
                num4 = getRndInt(1,99);
            }

            if(signValue === 1){
                sign = "-";
            }
            else if(signValue === 2){
                sign = "+"
            }
            else if(signValue === 3){
                sign = "*"
            }
        }

    }
    console.log("Game over! your score:", score)
}

function threeLives(){
    let lives = 3;
    let num1 = getRndInt(1,9);
    let num2 = getRndInt(1,9);
    let num3 = getRndInt(1,9);
    let num4 = getRndInt(1,9);
    let answer = 0;
    score = 0;

    let sign = "-";
    let signValue = 1;

    while(lives > 0){
        
        if(difficulty === 2 || difficulty === 3 && signValue ===3){
            console.log(num3, sign ,num4, "=");
        }
        else{
            console.log(num1, sign ,num2, "=");
        }
        


        if(signValue === 1){
            answer = num1 - num2;
        }
        else if(signValue === 2){
            answer = num1 + num2;
        }
        else if(signValue === 3){
            answer = num3 * num4;
        }

        
        
        let input = prompt("Enter your answer: ")
        
        if(isNaN(Number(input)) || input.trim() === ""){
            
            console.log("Skipped your score is still: ", score)
            

            
            if(difficulty === 1){
                signValue = getRndInt(1,2)
                num1 = getRndInt(1,9);
                num2 = getRndInt(1,9);
            }
            else if(difficulty === 2){
                signValue = getRndInt(1,3)
                num1 = getRndInt(1,99);
                num2 = getRndInt(1,99);
                num3 = getRndInt(1,9);
                num4 = getRndInt(1,9);
            }
            else if(difficulty === 3){
                signValue = getRndInt(1,3)
                num1 = getRndInt(1,999);
                num2 = getRndInt(1,999);
                num3 = getRndInt(1,99);
                num4 = getRndInt(1,99);
            }

            if(signValue === 1){
                sign = "-";
            }
            else if(signValue === 2){
                sign = "+"
            }
            else if(signValue === 3){
                sign = "*"
            }
            continue;
        }

        input = Number(input);

        if(answer === input){
            score = score + 10;
            
            console.log("Correct! Your score is: ", score)

            if(difficulty === 1){
                signValue = getRndInt(1,2)
                num1 = getRndInt(1,9);
                num2 = getRndInt(1,9);
            }
            else if(difficulty === 2){
                signValue = getRndInt(1,3)
                num1 = getRndInt(1,99);
                num2 = getRndInt(1,99);
                num3 = getRndInt(1,9);
                num4 = getRndInt(1,9);
            }
            else if(difficulty === 3){
                signValue = getRndInt(1,3)
                num1 = getRndInt(1,999);
                num2 = getRndInt(1,999);
                num3 = getRndInt(1,99);
                num4 = getRndInt(1,99);
            }

            if(signValue === 1){
                sign = "-";
            }
            else if(signValue === 2){
                sign = "+"
            }
            else if(signValue === 3){
                sign = "*"
            }
        }
        else{
            score = score -5; 
            lives = lives - 1;

            console.log("wrong answer! Your score is: ", score)

            if(difficulty === 1){
                signValue = getRndInt(1,2)
                num1 = getRndInt(1,9);
                num2 = getRndInt(1,9);
            }
            else if(difficulty === 2){
                signValue = getRndInt(1,3)
                num1 = getRndInt(1,99);
                num2 = getRndInt(1,99);
                num3 = getRndInt(1,9);
                num4 = getRndInt(1,9);
            }
            else if(difficulty === 3){
                signValue = getRndInt(1,3)
                num1 = getRndInt(1,999);
                num2 = getRndInt(1,999);
                num3 = getRndInt(1,99);
                num4 = getRndInt(1,99);
            }

            if(signValue === 1){
                sign = "-";
            }
            else if(signValue === 2){
                sign = "+"
            }
            else if(signValue === 3){
                sign = "*"
            }
        }

    }
    if(lives === 0){
        console.log("Game over! your score:", score);
    }
    
}