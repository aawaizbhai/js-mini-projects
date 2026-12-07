const mycheckbox = document.getElementById("mycheckbox");
const visabtn = document.getElementById("visabtn");
const mastercardbtn = document.getElementById("mastercardbtn");
const mysubmit = document.getElementById("mysubmit");
const paypalbtn = document.getElementById("paypalbtn");
const subresult = document.getElementById("subresult");
const paymentresult = document.getElementById("paymentresult");

mysubmit.onclick = function (){
    if(mycheckbox.checked){
        subresult.textContent = 'you are SUBSCRIBED';
    }
    else{
        subresult.textContent = 'you are  NOT SUBSCRIBED !';
    }

if(visabtn.checked){
    paymentresult.textContent = 'you are paying with visa';
}
else if(mastercardbtn.checked){
    paymentresult.textContent = 'you are paying with mastercard';
}
else if(paypalbtn.checked){
    paymentresult.textContent = 'you are paying with paypal';
}
else{
    paymentresult.textContent = 'you must select a payment getway'
}
}