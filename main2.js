let canv = document.getElementById("canvas2"); //холст
let ctx = canv.getContext("2d");

let AAAAAAAAAAAAAAAAA_LUCHEZARNOST = new Image()

AAAAAAAAAAAAAAAAA_LUCHEZARNOST.src = '1c6a4ab7eded32ca438d59c220574bfd.jpg'

let pustota = new Image()
pustota.src = 'i.jpg'

let luchezarnost = new Image()
luchezarnost.src = 'dbb9dd9f06a2e8010978b6660bb82e75.jpg'

lX = 100 // падший рыцарь
lY = 200

pX = 300 // гг
pY = 200

    time = 0

    score = 0

    document.addEventListener('click', function(event){
        let rect = canv.getBoundingClientRect();

        let clickX = event.clientX - rect.left
        let clickY = event.clientY - rect.top


        if (clickX >= pX && clickX <= pX + 100 && clickY >= pY && clickY <= pY + 100){
            score += 1

        pX = Math.random() * 800
        pY = Math.random() * 600
            
        }

        if (clickX >= lX && clickX <= lX + 160 && clickY >= lY && clickY <= lY + 110){
            AAAAAAAAAAAAAAAAA_LUCHEZARNOST.src = '1c6a4ab7eded32ca438d59c220574bfd.jpg'
            ctx.drawImage(AAAAAAAAAAAAAAAAA_LUCHEZARNOST, 0,0, 1000,600)
            setTimeout(function(){
                window.location.href = 'end.html'; }, 6000)
            return
        }

    }
)

function draw(){
    ctx.drawImage(AAAAAAAAAAAAAAAAA_LUCHEZARNOST, 0, 0,   1000, 600);
    ctx.drawImage(pustota, pX, pY, 100, 100)
    ctx.drawImage(luchezarnost, lX, lY, 160, 110)

    if (time > 200){
        time = 0
        lX = Math.random() * 800
        lY = Math.random() * 600

        pX = Math.random() * 800
        pY = Math.random() * 600
    } else{
        time += 1
    }

        ctx.fillStyle = "white";
    ctx.font = 'bold 50px Arial';
    ctx.textAlign ='center';
    ctx.fillText("Score: " + score, 1000 / 2, 40)

        if (score >= 20){
                AAAAAAAAAAAAAAAAA_LUCHEZARNOST.src = '1c6a4ab7eded32ca438d59c220574bfd.jpg'
            ctx.drawImage(AAAAAAAAAAAAAAAAA_LUCHEZARNOST, 0,0, 1000,600)
            setTimeout(function(){
                window.location.href = 'end.html'; }, 3000)
            return
            }
    requestAnimationFrame(draw);

}

AAAAAAAAAAAAAAAAA_LUCHEZARNOST.onload = draw;