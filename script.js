/* =========================
   LOADER
========================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        const loader =
        document.getElementById("loader");

        if(loader){
            loader.style.display = "none";
        }

    }, 3000);

});


/* =========================
   PAGE SYSTEM
========================= */

let currentPage = 1;

function nextPage(){

    if(currentPage >= 6) return;

    document
    .getElementById("page" + currentPage)
    .classList
    .remove("active");

    currentPage++;

    document
    .getElementById("page" + currentPage)
    .classList
    .add("active");

}

function prevPage(){

    if(currentPage <= 1) return;

    document
    .getElementById("page" + currentPage)
    .classList
    .remove("active");

    currentPage--;

    document
    .getElementById("page" + currentPage)
    .classList
    .add("active");

}


/* =========================
   START GIFT
========================= */

function startGift(){

    const music =
    document.getElementById("bgMusic");

    if(music){
        music.play();
    }

    nextPage();
}


/* =========================
   REPLAY
========================= */

function restartPages(){

    document
    .getElementById("page" + currentPage)
    .classList
    .remove("active");

    currentPage = 1;

    document
    .getElementById("page1")
    .classList
    .add("active");

}


/* =========================
   SLIDESHOW
========================= */

const photos = [

    "assets/photos/photo1.jpg",

    "assets/photos/photo2.jpg",

    "assets/photos/photo3.jpg",

    "assets/photos/photo4.jpg",

    "assets/photos/photo5.jpg"

];

let currentPhoto = 0;

setInterval(() => {

    const slide =
    document.getElementById("slide");

    if(!slide) return;

    currentPhoto++;

    if(currentPhoto >= photos.length){
        currentPhoto = 0;
    }

    slide.src =
    photos[currentPhoto];

}, 2500);


/* =========================
   REASONS
========================= */

const reasons = [

    "Karena senyummu selalu berhasil membuat hariku lebih baik ❤️",

    "Karena tawamu adalah suara favoritku ❤️",

    "Karena kamu selalu spesial bagiku ❤️",

    "Karena perhatian kecilmu sangat berarti ❤️",

    "Karena kamu membuat hari biasa terasa luar biasa ❤️",

    "Karena kamu adalah rumah yang nyaman ❤️",

    "Karena kamu adalah alasan banyak senyumku ❤️",

    "Karena kamu adalah kamu ❤️"

];

let reasonIndex = 0;

setInterval(() => {

    const reasonBox =
    document.getElementById("reason-box");

    if(!reasonBox) return;

    reasonBox.innerHTML =
    reasons[reasonIndex];

    reasonIndex++;

    if(reasonIndex >= reasons.length){
        reasonIndex = 0;
    }

}, 2000);


/* =========================
   HEARTS
========================= */

function createHeart(startX, startY){

    const heart =
    document.createElement("div");

    heart.className = "heart";

    heart.innerHTML =
    ["❤️","💕","💖","💗"]
    [Math.floor(Math.random()*4)];

    if(typeof startX === "number" && typeof startY === "number"){
        heart.style.left = startX + "px";
        heart.style.top = startY + "px";
    } else {
        heart.style.left =
        Math.random()*100 + "vw";

        heart.style.top =
        (-30 + Math.random()*20) + "px";
    }

    heart.style.fontSize =
    (15 + Math.random()*25) + "px";

    heart.style.setProperty("--drift", (Math.random()*70 - 35) + "vw");
    heart.style.setProperty("--rotate", (Math.random()*720 - 360) + "deg");

    heart.style.animation =
    "fall " +
    (3 + Math.random()*3) +
    "s cubic-bezier(0.17,0.67,0.44,1.01) forwards";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);

}

function confetti(){
    const button = document.getElementById("celebrateBtn");
    let originX = window.innerWidth / 2;
    let originY = window.innerHeight / 2;
    let spreadX = 120;
    let spreadY = 80;

    if(button){
        const rect = button.getBoundingClientRect();
        originX = rect.left + rect.width / 2;
        originY = rect.top + rect.height / 2;
        spreadX = rect.width * 2;
        spreadY = rect.height * 2;
    }

    for(let i = 0; i < 28; i++){
        setTimeout(() => {
            const x = originX + (Math.random() - 0.5) * spreadX;
            const y = originY + (Math.random() - 0.5) * spreadY;
            createHeart(x, y);
        }, i * 40);
    }
}

setInterval(createHeart, 400);


/* =========================
   SAKURA
========================= */

function createSakura(){

    const sakura =
    document.createElement("div");

    sakura.className = "sakura";

    sakura.innerHTML = "🌸";

    sakura.style.left =
    Math.random()*100 + "vw";

    sakura.style.fontSize =
    (15 + Math.random()*20) + "px";

    sakura.style.animation =
    "sakuraFall " +
    (5 + Math.random()*5) +
    "s linear forwards";

    document.body.appendChild(sakura);

    setTimeout(() => {
        sakura.remove();
    }, 10000);

}

setInterval(createSakura, 600);


