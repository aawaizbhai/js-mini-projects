const mytext = document.getElementById("mytext");
const mysubmit = document.getElementById("mysubmit");
const resultelement = document.getElementById("resultelement");

let age;

mysubmit.onclick = function (){
    age = mytext.value;
    age = Number(age);

    if(age >= 100){
        resultelement.textContent = `you are TOO OLD to enter this site`;
    }
    else if(age >= 18){
        resultelement.textContent = `you are old enough to enter this site`;
    }
    else if(age < 0){
        resultelement.textContent =`your age can't be below zero`;
    }
    else if(age === 0){
        resultelement.textContent = `you were just born . you can't enter`;
    }
    else{
        resultelement.textContent = `you are not old enough to enter this site`;
    }
}