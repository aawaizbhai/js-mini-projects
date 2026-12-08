const minNum = 1;
const maxNum = 100;

const answer = Math.floor(Math.random() * (maxNum -  minNum + 1) + minNum);

let attempts = 0;
let guess;
let running = true;

while(running){

    guess = window.prompt(`Enter a number between ${minNum} - ${maxNum}`);
    guess = Number(guess);

    if(isNaN(guess)){
        window.alert("please enter a valid number");
    }
    else if(guess < minNum || guess > maxNum){
        console.log("Hit out of range:", guess);
        window.alert("please enter a valid number");
    }
    else{
        attempts++;
        if(guess < answer){
            window.alert("TOO LOW! try again.");
        }
        else if(guess > answer){
            window.alert("TOO HIGH! try again.");
        }
        else{
            window.alert(`CONGRATULATIONS! The answer was ${answer} and attempts took was ${attempts}0`);
            running =  false;
        }
    }
}