let canv = document.getElementById("canvas3"); //холст
let ctx = canv.getContext("2d");

let griiiiiimm = new Image()

griiiiiimm.src = 'houssame-khairane-grimmcropped.jpg'

let soul = new Image()
soul.src = 'soul.hollow_knight.jpg'

let geo = new Image()
geo.src = '1628978806_preview_Hollow_Knight_Geo.png'

let busini = new Image()
busini.src = 'frayed-rosary-bead.jpg'

let soul2 = new Image()
soul2.src = 'soul.hollow_knight.jpg'

let geo2 = new Image()
geo2.src = '1628978806_preview_Hollow_Knight_Geo.png'

let busini2 = new Image()
busini2.src = 'frayed-rosary-bead.jpg'

let soul3 = new Image()
soul3.src = 'soul.hollow_knight.jpg'

let geo3 = new Image()
geo3.src = '1628978806_preview_Hollow_Knight_Geo.png'

let busini3 = new Image()
busini3.src = 'frayed-rosary-bead.jpg'

sX = 100 
sY = 0
gX = 300
gY = 0
bX = 500
bY = 0

s2X = 100
s2Y = 200
g2X = 300
g2Y = 200
b2X = 500
b2Y = 200

s3X = 100
s3Y = 400
g3X = 300
g3Y = 400
b3X = 500
b3Y = 400

            time = 0

            score = 0

document.addEventListener('click', function(event){
    let rect = canv.getBoundingClientRect();
    let clickX = event.clientX - rect.left
    let clickY = event.clientY - rect.top
    let clicked = false; // Флаг чтобы отследить было ли нажатие

    // Проверяем по порядку, и если нажали на одну картинку - остальные не проверяем
    // первая строка
    if (!clicked && clickX >= sX && clickX <= sX + 160 && clickY >= sY && clickY <= sY + 110){
        score += 1
        sX = -200
        sY = -200
        clicked = true
    }
    else if (!clicked && clickX >= gX && clickX <= gX + 160 && clickY >= gY && clickY <= gY + 110){
        score += 1
        gX = -200
        gY = -200
        clicked = true
    }
    else if (!clicked && clickX >= bX && clickX <= bX + 160 && clickY >= bY && clickY <= bY + 110){
        score += 1
        bX = -200
        bY = -200
        clicked = true
    }
    // вторая строка
    else if (!clicked && clickX >= s2X && clickX <= s2X + 160 && clickY >= s2Y && clickY <= s2Y + 110){
        score += 1
        s2X = -200
        s2Y = -200
        clicked = true
    }
    else if (!clicked && clickX >= g2X && clickX <= g2X + 160 && clickY >= g2Y && clickY <= g2Y + 110){
        score += 1
        g2X = -200
        g2Y = -200
        clicked = true
    }
    else if (!clicked && clickX >= b2X && clickX <= b2X + 160 && clickY >= b2Y && clickY <= b2Y + 110){
        score += 1
        b2X = -200
        b2Y = -200
        clicked = true
    }
    // третья строка
    else if (!clicked && clickX >= s3X && clickX <= s3X + 160 && clickY >= s3Y && clickY <= s3Y + 110){
        score += 1
        s3X = -200
        s3Y = -200
        clicked = true
    }
    else if (!clicked && clickX >= g3X && clickX <= g3X + 160 && clickY >= g3Y && clickY <= g3Y + 110){
        score += 1
        g3X = -200
        g3Y = -200
        clicked = true
    }
    else if (!clicked && clickX >= b3X && clickX <= b3X + 160 && clickY >= b3Y && clickY <= b3Y + 110){
        score += 1
        b3X = -200
        b3Y = -200
        clicked = true
    }
})

function draw(){
    ctx.drawImage(griiiiiimm, 0, 0,   1000, 600);
    ctx.drawImage(soul, sX, sY, 160, 110)
    ctx.drawImage(geo, gX, gY, 160, 110)
    ctx.drawImage(busini, bX, bY, 160, 110)

    ctx.drawImage(soul2, s2X, s2Y, 160, 110)
    ctx.drawImage(geo2, g2X, g2Y, 160, 110)
    ctx.drawImage(busini2, b2X, b2Y, 160, 110)

    ctx.drawImage(soul3, s3X, s3Y, 160, 110)
    ctx.drawImage(geo3, g3X, g3Y, 160, 110)
    ctx.drawImage(busini3, b3X, b3Y, 160, 110)

            ctx.fillStyle = "white";
    ctx.font = 'bold 50px Arial';
    ctx.textAlign ='center';
    ctx.fillText("Score: " + score, 1000 / 2, 40)

            if (score >= 5){
                griiiiiimm.src = 'houssame-khairane-grimmcropped.jpg'
            ctx.drawImage(griiiiiimm, 0,0, 1000,600)
            setTimeout(function(){
                window.location.href = 'end.html'; }, 30000)
            return
            }

    requestAnimationFrame(draw);
}
griiiiiimm.onload = draw;