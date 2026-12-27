const text1=document.querySelector("#text1");
const email=document.querySelector("#email1");
const evet=document.querySelector("#Evet");
const hayir=document.querySelector("#Hayir");
const say1=document.querySelector("#say1");
const password=document.querySelector("#password");
const password2=document.querySelector("#password2");
const button=document.querySelector("#button1");
let pass=0;
let name1;
let emailacc;
let phone;
let passwordOGG;
button.addEventListener("click",function(){
    if(pass==1 && name1==text1.value && emailacc==email.value){
        alert("hesap zaten kaydedildi");
    }
    else if(pass==1 && emailacc==email.value){
        alert("bu email için bir hesap var");
    }
    else if(pass==1 && name1==text1.value){
        alert("kulanıcı adı zaten kullanımda");
    }
    else if(text1.value==""){
        alert("kulanıcı adı girin");
    }
    else if(email.value==""){
        alert("email girin");
    }
    else if(evet.checked==false && hayir.checked==false){
        alert("telefon numarası seçiminizi yapın");
    }
    else if(evet.checked==true && say1.value==""){
        alert("telefon numarasını giriniz");
    }
    else if(hayir.checked==true && say1.value!=""){
        alert("telefon numarasına hayır demenize rağmen telefon numarası girilmiş");
    }
    else if(password.value==""){
        alert("şifre girin");
    }
    else if(password2.value==""){
        alert("şifreyi tekrar girin");
    }
    else if(password.value!=password2.value){
        alert("şifre ile tekrarı aynı olmalı");
    }
    else{
        alert("sıkıntısız kaydedildi");
        button.value="kaydedildi"
        pass=1;
        name1=text1.value;
        emailacc=email.value;
        if(evet.checked==true){
            phone=say1.value;
        }
        passwordOGG=password.value;
    }
});
const temaBtn = document.querySelector("#temaBtn");
temaBtn.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    temaBtn.value = isLight ? "Koyu Tema" : "Açık Tema";
});
