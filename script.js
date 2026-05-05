let current = 0;
let screens = document.querySelectorAll(".screen");

function nextScreen() {
    screens[current].classList.remove("active");
    current++;
    screens[current].classList.add("active");
}

function openLetter() {
    document.getElementById("music").play();
    nextScreen();
}

function showHearts() {
    for (let i = 0; i < 25; i++) {
        let heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.bottom = "0px";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 4000);
    }
}