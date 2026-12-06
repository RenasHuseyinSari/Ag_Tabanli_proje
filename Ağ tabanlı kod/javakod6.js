let button1=document.querySelector("#button1");
let say=1;
button1.addEventListener("click",function(){
    say=say+1;
    if(say%2==0){
        button1.value="Aşağıdaki linklerle sayfa değistirbilirsiniz"
    }
    else{
        button1.value="Merhaba!"
    }
})