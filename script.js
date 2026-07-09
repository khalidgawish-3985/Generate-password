let a=document.getElementById("y");
let i=document.getElementById("inpu");
let msg = document.getElementById("msg");
let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lower = "abcdefghijklmnopqrstuvwxyz";
let num = "0123456789";
let sym = "!@#$%^&*";

function w(){
    let u=""
    let co=upper + lower + num + sym;
    for (let q=0;q<13;q++){
        let rand=Math.floor(Math.random()*co.length)
        u+=co[rand]
    }
    i.value=u
}

function copy() {
    navigator.clipboard.writeText(i.value);
    
    msg.style.display = "block";
    
    setTimeout(() => {
        msg.style.display = "none";
    }, 2000);
}

a.addEventListener("click",function(){
    copy()
})