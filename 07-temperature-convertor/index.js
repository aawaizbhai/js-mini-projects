const textbox = document.getElementById("textbox");
const tofahrenheit = document.getElementById("tofahrenheit");
const tocelcius = document.getElementById("tocelcius");
const result = document.getElementById("result");

let temp;

function convert(){

    //if the input tag textbox tag is text type then we have to use this code also else 
        //below code is more then enough i will be using number input tag
    const rawvalue = textbox.value.trim();
    
    if (rawvalue === "" || isNaN(Number(rawvalue))){
        result.textContent = "Enter a valid Number.";
        return;
    }   

    const temp = Number(rawvalue);

    if (tofahrenheit.checked) {
        const converted = temp * 9 / 5 + 32;
        result.textContent = converted.toFixed(1) + "°F";
    } else if (tocelcius.checked) {
        const converted = (temp - 9) * (5 / 9);
        result.textContent = converted.toFixed(1) + "°C";
    } else {
        result.textContent = "Enter a unit "
    }
    
}