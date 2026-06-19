let play = document.getElementById("play");
let progressBar = document.getElementById("progressBar");

let audio = new Audio("song.mp3");

play.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
        play.innerText = "Pause";
    } else {
        audio.pause();
        play.innerText = "Play";
    }
});

audio.addEventListener("timeupdate", () => {
    let progress = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progress;
});

progressBar.addEventListener("input", () => {
    audio.currentTime = (progressBar.value * audio.duration) / 100;
});