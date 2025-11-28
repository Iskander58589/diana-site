/* Галерея */
let index = 0;
const images = document.querySelectorAll(".images img");

function showImage(i) {
    images.forEach(img => img.classList.remove("active"));
    images[i].classList.add("active");
}

document.querySelector(".next").onclick = () => {
    index = (index + 1) % images.length;
    showImage(index);
};

document.querySelector(".prev").onclick = () => {
    index = (index - 1 + images.length) % images.length;
    showImage(index);
};

showImage(index);

/* === Плавающие сердечки === */
const heartBg = document.querySelector(".heart-bg");
for(let i=0;i<30;i++){
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤";
    heart.style.left = Math.random()*100+"vw";
    heart.style.fontSize = 10 + Math.random()*15 + "px";
    heart.style.animationDuration = 10 + Math.random()*20 + "s";
    heartBg.appendChild(heart);
}

/* === Плавающие комплименты === */
const compliments = ["Ты красавица","Ты лучшая","Ты талантлива","Ты невероятная","Ты сияешь","Ты особенная"];
const complimentBg = document.querySelector(".compliment-bg");
for(let i=0;i<10;i++){
    const c = document.createElement("div");
    c.className = "compliment";
    c.innerText = compliments[Math.floor(Math.random()*compliments.length)];
    c.style.left = Math.random()*90+"vw";
    c.style.fontSize = 15 + Math.random()*20 + "px";
    c.style.animationDuration = 15 + Math.random()*25 + "s";
    complimentBg.appendChild(c);
}
