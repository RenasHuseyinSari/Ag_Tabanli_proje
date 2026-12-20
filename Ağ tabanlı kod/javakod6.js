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
function changeImage() {
    const img = document.getElementById("myImage");

    if (img.src.includes("cinema2.webp")) {
        img.src = "cinema.jpg";
    } else {
        img.src = "cinema2.webp";
    }
}