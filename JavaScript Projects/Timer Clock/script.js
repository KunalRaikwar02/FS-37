let hour = document.querySelector("#hours");
let min = document.querySelector("#minutes");
let sec = document.querySelector("#seconds");
let start = document.querySelector("#start");

let hours = 0;
let minutes = 0;
let seconds = 0;

let timer;

start.addEventListener("click", function () {

    if (timer) return;

    timer = setInterval(function () {

        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        hour.innerText = hours;
        min.innerText = minutes;
        sec.innerText = seconds;

    }, 1000);

});

