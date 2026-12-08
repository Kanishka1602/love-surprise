function nextScreen(number) {

    for (let i = 1; i <= 5; i++) {
        document.getElementById("screen" + i).style.display = "none";
    }

    document.getElementById("screen" + number).style.display = "block";
}

function forgive() {
    document.getElementById("screen5").innerHTML = `
        <h1>YAYYYYY ADUUUU! ❤️🥹</h1>

        <div style="font-size:100px; animation: heartbeat 1s infinite;">
            🧸
        </div>

        <h2>You just made my day!</h2>

        <p>Sending you the biggest teddy bear hug! 💗</p>

        <p>More smiles, silly jokes and beautiful memories! ❤️</p>
    `;
}

function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 500);
function openLetter() {
    document.querySelector(".envelope").style.display = "none";
    document.getElementById("letter").style.display = "block";
}
function toggleMusic() {
    const song = document.getElementById("mySong");
    const button = document.getElementById("musicBtn");

    if (song.paused) {
        song.play();
        button.innerHTML = "⏸️ Pause Our Song";
    } else {
        song.pause();
        button.innerHTML = "🎵 Play Our Song";
    }
}