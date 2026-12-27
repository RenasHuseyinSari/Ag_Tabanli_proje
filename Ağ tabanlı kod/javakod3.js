let rev1=document.querySelector("#film1");
let rev2=document.querySelector("#film2");
let rev3=document.querySelector("#film3");
let button1=document.querySelector("#button1");
let button2=document.querySelector("#button2");
let button3=document.querySelector("#button3");
let pass1;
let pass2;
let pass3;
button1.addEventListener("click",function(){
    if(rev1.value==""){
        alert("rating yok");
    }
    else if(button1.value=="kaydedildi" && pass1!=rev1.value){
        pass1=rev1.value;
        alert("rating değiştirildi");
    }
    else{
        pass1=rev1.value;
        button1.value="kaydedildi";
    }
});
button2.addEventListener("click",function(){
    if(rev2.value==""){
        alert("rating yok");
    }
    else if(button2.value=="kaydedildi" && pass2!=rev2.value){
        pass2=rev2.value;
        alert("rating değiştirildi");
    }
    else{
        pass2=rev2.value;
        button2.value="kaydedildi";
    }
});
button3.addEventListener("click",function(){
    if(rev3.value==""){
        alert("rating yok");
    }
    else if(button3.value=="kaydedildi" && pass3!=rev3.value){
        pass3=rev3.value;
        alert("rating değiştirildi");
    }
    else{
        pass3=rev3.value;
        button3.value="kaydedildi";
    }
});
const temaBtn = document.querySelector("#temaBtn");
temaBtn.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    temaBtn.value = isLight ? "Koyu Tema" : "Açık Tema";
});
