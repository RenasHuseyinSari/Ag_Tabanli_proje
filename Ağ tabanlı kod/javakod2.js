let rate1=document.querySelector("#rating1");
let rate2=document.querySelector("#rating2");
let rate3=document.querySelector("#rating3");
let rate4=document.querySelector("#rating4");
let rate5=document.querySelector("#rating5");
let rate6=document.querySelector("#rating6");
let rate7=document.querySelector("#rating7");
let rate8=document.querySelector("#rating8");
let rate9=document.querySelector("#rating9");
let button1=document.querySelector("#button1");
let button2=document.querySelector("#button2");
let button3=document.querySelector("#button3");
let button4=document.querySelector("#button4");
let button5=document.querySelector("#button5");
let button6=document.querySelector("#button6");
let button7=document.querySelector("#button7");
let button8=document.querySelector("#button8");
let button9=document.querySelector("#button9");
let pass1;
let pass2;
let pass3;
let pass4;
let pass5;
let pass6;
let pass7;
let pass8;
let pass9;
button1.addEventListener("click",function(){
    if(rate1.value==""){
        alert("rating yok");
    }
    else if (rate1.value < 0 || rate1.value > 10) {
        alert("0 ile 10 arasında puan girilmeli");
    }
    else{
        pass1=rate1.value
    }
});
button2.addEventListener("click",function(){
    if(rate2.value==""){
        alert("rating yok");
    }
    else if (rate2.value < 0 || rate2.value > 10) {
        alert("0 ile 10 arasında puan girilmeli");
    }
    else{
        pass2=rate2.value
    }
});
button3.addEventListener("click",function(){
    if(rate3.value==""){
        alert("rating yok");
    }
    else if (rate3.value < 0 || rate3.value > 10) {
        alert("0 ile 10 arasında puan girilmeli");
    }
    else{
        pass3=rate3.value
    }
});
button4.addEventListener("click",function(){
    if(rate4.value==""){
        alert("rating yok");
    }
    else if (rate4.value < 0 || rate4.value > 10) {
        alert("0 ile 10 arasında puan girilmeli");
    }
    else{
        pass4=rate4.value
    }
});
button5.addEventListener("click",function(){
    if(rate5.value==""){
        alert("rating yok");
    }
    else if (rate5.value < 0 || rate5.value > 10) {
        alert("0 ile 10 arasında puan girilmeli");
    }
    else{
        pass5=rate5.value
    }
});
button6.addEventListener("click",function(){
    if(rate6.value==""){
        alert("rating yok");
    }
    else if (rate6.value < 0 || rate6.value > 10) {
        alert("0 ile 10 arasında puan girilmeli");
    }
    else{
        pass6=rate6.value
    }
});
button7.addEventListener("click",function(){
    if(rate7.value==""){
        alert("rating yok");
    }
    else if (rate7.value < 0 || rate7.value > 10) {
        alert("0 ile 10 arasında puan girilmeli");
    }
    else{
        pass7=rate7.value
    }
});
button8.addEventListener("click",function(){
    if(rate8.value==""){
        alert("rating yok");
    }
    else if (rate8.value < 0 || rate8.value > 10) {
        alert("0 ile 10 arasında puan girilmeli");
    }
    else{
        pass8=rate8.value
    }
});
button9.addEventListener("click",function(){
    if(rate9.value==""){
        alert("rating yok");
    }
    else if (rate9.value < 0 || rate9.value > 10) {
        alert("0 ile 10 arasında puan girilmeli");
    }
    else{
        pass9=rate9.value
    }
});
const temaBtn = document.querySelector("#temaBtn");
temaBtn.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    temaBtn.value = isLight ? "Koyu Tema" : "Açık Tema";
});