
let canv = document.getElementById("myCanvas"); //холст
let ctx = canv.getContext("2d");

let purple = new Image(); // фиолетовый

let domain_expension = new Image(); // расширение территории, бескрайняя пустота

let red = new Image(); // красный
let blue = new Image(); // синний

purple.src = "Hollow_Purple_-_Item_-_Fortnite.webp";
domain_expension.src = "9ca8653425cab3976aaa55ff59743612.jpg";
red.src = "0b4963efaa37ac5506be71150044eeed.png";
blue.src = "10f2518e8a41ace562d469f770b11c2e7e87e233r1-736-736v2_hq.jpg";

let dE1 = 600 // корды препятствий
let dE2 = 600

let purpleY = 300

let gravity = 1

var score = 0

//обработка кнопки нажать
document.addEventListener("keydown", function(event){
    if (event.code== "Space"){
        gravity = - 5
    }
})

function Callision(){
    if(100 < dE1+100  && 100+100 > dE1  && purpleY < 100+100 && purpleY + 100 > 100){
        return true
    }
        if(100 < dE2+200  && 100+100 > dE2  && purpleY < 200+500 && purpleY + 100 > 500){
        return true
    } }


function draw() {
    ctx.drawImage(domain_expension, 0, 0, 1000, 600);
    ctx.drawImage(purple, 100, purpleY, 100, 100);

    ctx.drawImage(blue, dE1, 100, 100, 100);
    ctx.drawImage(red, dE2, 500,200, 100);

    ctx.fillStyle = "white";
    ctx.font = 'bold 50px Arial';
    ctx.textAlign ='center';
    ctx.fillText("Score: " + score, 1000 / 2, 40)

    if (Callision()){
        domain_expension.src = "maxresdefault.jpg"
        ctx.drawImage(domain_expension, 0,0, 1000, 600)
        setTimeout(function(){
            window.location.href = 'end.html'
        },3000)
    }

    if (purpleY < 600) {
    purpleY += gravity
    gravity += 0.1  }
    else {
        domain_expension.src = 'gojozapechatali (1).jpg'
        ctx.drawImage(domain_expension, 0,0, 1000,600)
        setTimeout(function(){
            window.location.href = 'end.html'
        },3000)
    }

    dE1 -= 2
    dE2 -= 2

    if (dE1 < 0){
        dE1 = 1000
        score += 1
    }
    if (dE2 < 0){
        dE2 = 1000
   }

   if (score >= 30){
    domain_expension.src = 'maxresdefault.jpg'
    ctx.drawImage(domain_expension, 0,0, 1000, 600)
        setTimeout(function(){
            window.location.href = 'end.html'
        },3000)
   }

    requestAnimationFrame(draw); //перезапуск функци
}


domain_expension.onload = draw;