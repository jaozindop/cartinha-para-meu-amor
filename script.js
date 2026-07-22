// ABRIR ENVELOPE

const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");


envelope.addEventListener("click", () => {

    envelope.style.display = "none";

    letter.style.display = "block";

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});



// CORAÇÕES BRANCOS FLUTUANDO

const hearts = document.querySelector(".hearts");


function createHeart(){

    const heart = document.createElement("span");

    heart.innerHTML = "♡";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
    (Math.random() * 5 + 5) + "s";


    heart.style.fontSize =
    (Math.random() * 20 + 15) + "px";


    hearts.appendChild(heart);


    setTimeout(()=>{

        heart.remove();

    },8000);

}


setInterval(createHeart,400);



// CONTADOR DESDE 11/09/2025

const startDate = new Date("2025-09-11T00:00:00");


function updateTime(){

    const now = new Date();


    let diff = now - startDate;


    let seconds = Math.floor(diff / 1000);

    let minutes = Math.floor(seconds / 60);

    let hours = Math.floor(minutes / 60);

    let days = Math.floor(hours / 24);


    seconds %= 60;
    minutes %= 60;
    hours %= 24;


    let months = Math.floor(days / 30);

    let years = Math.floor(months / 12);


    months %= 12;


    document.getElementById("time").innerHTML =
    years + " anos, " +
    months + " meses, " +
    days + " dias, " +
    hours + " horas, " +
    minutes + " minutos e " +
    seconds + " segundos ❤️";

}


setInterval(updateTime,1000);

updateTime();